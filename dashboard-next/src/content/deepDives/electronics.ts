// The electronics deep dive (Dec 12, 2026): what's in scope and what isn't, by product, material and market.
// Built from tmp/deep_dive/electronics/electronics_v2.md, the research doc after verification. Database findings are left out.
import type { DeepDive } from './types';
import { ELECTRONICS_META } from './meta';

export const ELECTRONICS: DeepDive = {
 ...ELECTRONICS_META,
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
     "t": "Sell a phone in London and it's regulated e-waste. Sell it in most US states and it isn't. The difference is how each law draws its scope."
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
       "t": "There are three ways a law draws its scope.",
       "b": 1
      }
     ]
    ],
    [
     [
      {
       "t": "Open scope",
       "b": 1
      },
      {
       "t": ": everything that runs on a plug or a battery, minus named exclusions. This is the EU model (since Aug 15, 2018), and it's spreading. The UK, Norway, Türkiye (since Jan 1, 2024), South Korea (since Jan 1, 2026), Chile, Uruguay, the Dominican Republic, South Africa, Israel and the Western Balkans all use it."
      }
     ]
    ],
    [
     [
      {
       "t": "Closed list",
       "b": 1
      },
      {
       "t": ": only named products. Most US states, Japan, Taiwan, Cambodia, Kazakhstan, Singapore, Brazil and Australia's national scheme work this way."
      }
     ]
    ],
    [
     [
      {
       "t": "Categories",
       "b": 1
      },
      {
       "t": ": a fixed set of categories with product examples. India (106 items), China (a 14-product catalog), Colombia, Peru, Nigeria and Bangladesh use categories."
      }
     ]
    ],
    [
     [
      {
       "t": "In the US, the list is the whole story.",
       "b": 1
      },
      {
       "t": " 24 states and DC run an electronics recycling program (Utah's law now requires only reporting and education). Colorado, Massachusetts and New Hampshire have landfill bans only. The common core is TVs, monitors, desktops and laptops. Beyond that it varies:"
      }
     ]
    ],
    [
     [
      {
       "t": "phones are excluded almost everywhere;"
      }
     ]
    ],
    [
     [
      {
       "t": "printers, peripherals, game consoles and AV boxes are in only in some states;"
      }
     ]
    ],
    [
     [
      {
       "t": "screen floors range from 4 to 9 inches;"
      }
     ]
    ],
    [
     [
      {
       "t": "most programs cover household waste only."
      }
     ]
    ]
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "California is the outlier. Consumers pay an advance fee at sale ($4 to $6 per screen device), and since Jan 1, 2026 a second fee covers products with batteries the user can't easily remove (1.5% of price, capped at $15). Texas charges TV makers a $2,500 yearly registration fee unless they run a group take-back program."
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
       "t": "Alberta went from IT and AV only to 500+ product types on Apr 1, 2025.",
       "b": 1
      },
      {
       "t": " Since 2024, the provinces have added:"
      }
     ]
    ],
    [
     [
      {
       "t": "small appliances in Alberta, Nova Scotia, New Brunswick and Newfoundland;"
      }
     ]
    ],
    [
     [
      {
       "t": "tools and toys in Alberta and Newfoundland;"
      }
     ]
    ],
    [
     [
      {
       "t": "e-bikes in Newfoundland and PEI;"
      }
     ]
    ],
    [
     [
      {
       "t": "decorations and signs, accessories and battery-containing products (vapes included) in BC: plans due Dec 15, 2026, approved plans required from Aug 1, 2027 and Oct 1, 2027;"
      }
     ]
    ],
    [
     [
      {
       "t": "a wider list in PEI from Aug 1, 2027."
      }
     ]
    ]
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Saskatchewan replaced its regulation on Sep 4, 2025."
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
       "t": "Products where markets disagree most:",
       "b": 1
      }
     ]
    ],
    [
     [
      {
       "t": "phones",
       "b": 1
      },
      {
       "t": ": out in most US states, Australia's scheme and Canada's western programs; in everywhere with open scope;"
      }
     ]
    ],
    [
     [
      {
       "t": "large appliances and fridges",
       "b": 1
      },
      {
       "t": ": out in the US, most of Canada and Australia's scheme; in elsewhere;"
      }
     ]
    ],
    [
     [
      {
       "t": "solar panels",
       "b": 1
      },
      {
       "t": ": in under the EU, UK, India, Brazil and Chile; out in Japan, Australia's scheme and Bangladesh; their own programs in Washington state and NSW;"
      }
     ]
    ],
    [
     [
      {
       "t": "vapes",
       "b": 1
      },
      {
       "t": ": a separate UK category since Aug 12, 2025; banned single-use in France and Belgium; take-back by every seller in Germany since 2026; out in India and Australia's scheme;"
      }
     ]
    ],
    [
     [
      {
       "t": "e-bikes and e-scooters",
       "b": 1
      },
      {
       "t": ": newly in under Korea, Singapore, PEI and Newfoundland; treated as batteries in NSW."
      }
     ]
    ],
    [
     [
      {
       "t": "Who pays differs as much as scope.",
       "b": 1
      },
      {
       "t": " The models are:"
      }
     ]
    ],
    [
     [
      {
       "t": "producer schemes (most);"
      }
     ]
    ],
    [
     [
      {
       "t": "a consumer fee at sale (California; the visible fees in Alberta, Saskatchewan, Manitoba, Nova Scotia and PEI, and Yukon's surcharge; Japan's fee paid at disposal for large appliances);"
      }
     ]
    ],
    [
     [
      {
       "t": "a state fee instead of competing schemes (Hungary, Croatia, Serbia, Russia, Kazakhstan, Iceland, North Macedonia, Latvia's natural resources tax, Türkiye's recycling participation fee);"
      }
     ]
    ],
    [
     [
      {
       "t": "an import levy per item (Ghana's advance eco levy, Tanzania's levy on communications equipment, the Bahamas' environmental levy)."
      }
     ]
    ],
    [
     [
      {
       "t": "Watch these dates:",
       "b": 1
      }
     ]
    ]
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "| Date | Market | What happens |"
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "|---|---|---|"
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "| Jan 1, 2027 | Taiwan | New fees: laptops NT$39 → 91 (123 by 2029); monitors and TVs of 27 in. or less NT$127 → 210 |"
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "| Jan 1, 2027 | Netherlands | Businesses must hand e-waste only to approved channels |"
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "| Jul 1, 2027 | Kansas | Repair law applies |"
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "| Aug 1, 2027 | BC; PEI | Approved plans for BC's new categories; PEI's wider list applies |"
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "| Aug 1, 2027 | China | Updated hazardous-substance compliance catalogue applies |"
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "| Sep 30, 2027 | California | Cell Phone Recycling Act becomes inoperative (repealed Jan 1, 2028) |"
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "| Oct 1, 2027 | Michigan; BC | Michigan's $3,000 registration fee ends; BC battery-product plans must be approved |"
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "| Jan 1, 2028 | South Korea | Hazardous-substance scope widens |"
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "| May 7, 2028 | Chile | Targets and retailer take-back for stores over 400 m² |"
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "| Jul 1, 2029 | Utah | Program sunsets |"
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "| Dec 31, 2029 | South Carolina | Program sunsets |"
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "| Jan 31, 2030 | Washington | Solar panel plans due |"
    }
   ]
  },
  {
   "k": "h",
   "level": 2,
   "text": "How each market draws the line"
  },
  {
   "k": "h",
   "level": 3,
   "text": "Open scope (EU model)"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "The baseline is WEEE Directive 2012/19/EU. It covers equipment that depends on electric current or electromagnetic fields, rated up to 1,000 V AC or 1,500 V DC, in 6 categories:"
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
       "t": "temperature exchange;"
      }
     ]
    ],
    [
     [
      {
       "t": "screens over 100 cm²;"
      }
     ]
    ],
    [
     [
      {
       "t": "lamps;"
      }
     ]
    ],
    [
     [
      {
       "t": "large equipment (any side over 50 cm);"
      }
     ]
    ],
    [
     [
      {
       "t": "small equipment;"
      }
     ]
    ],
    [
     [
      {
       "t": "small IT."
      }
     ]
    ]
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Named exclusions include military equipment, large-scale stationary industrial tools, large fixed installations, means of transport (but not two-wheel electric vehicles that aren't type-approved, so most e-bikes and e-scooters are in), professional non-road mobile machinery, and implanted or infective medical devices."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Directive (EU) 2024/884 changed who pays for older products. Producers pay for solar panels only if placed on the market from Aug 13, 2012, and for open-scope products only from Aug 15, 2018. Member states had to transpose it by Oct 9, 2025; those that have include Denmark, Finland, the Netherlands, Austria and Slovenia. The Commission must report on a WEEE revision by Dec 31, 2026."
    }
   ]
  },
  {
   "k": "h",
   "level": 3,
   "text": "Closed lists (US model)"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "A US state's \"covered electronic device\" definition is the scope. Products outside it are simply not covered, whatever they contain. The second US table below gives each state's list. The patterns:"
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
       "t": "Always in:",
       "b": 1
      },
      {
       "t": " monitors and laptops, plus TVs everywhere except Missouri, Oklahoma and Virginia, which cover computers only."
      }
     ]
    ],
    [
     [
      {
       "t": "Usually in:",
       "b": 1
      },
      {
       "t": " desktops (not in California, whose fee is on screens, or in Maine's list), tablets and printers."
      }
     ]
    ],
    [
     [
      {
       "t": "Sometimes in:",
       "b": 1
      },
      {
       "t": " peripherals, AV players and boxes, game consoles, audio, small servers and routers. Oregon from Jan 1, 2026; Hawaii from 2023 and 2025; Illinois, New York and DC."
      }
     ]
    ],
    [
     [
      {
       "t": "Almost never in:",
       "b": 1
      },
      {
       "t": " phones (only California's battery-product fee and New Hampshire's landfill ban reach them), appliances, lamps and medical devices."
      }
     ]
    ],
    [
     [
      {
       "t": "Whose waste:",
       "b": 1
      },
      {
       "t": " usually households, sometimes small businesses (Maine up to 100 staff, Oregon up to 10, Washington under 50), schools and charities. Illinois from 2027 covers anyone dropping off 7 or fewer devices."
      }
     ]
    ]
   ]
  },
  {
   "k": "h",
   "level": 3,
   "text": "Categories (schedule model)"
  },
  {
   "k": "list",
   "ordered": false,
   "items": [
    [
     [
      {
       "t": "India.",
       "b": 1
      },
      {
       "t": " Schedule I of the E-Waste (Management) Rules 2022 lists 106 items in 7 categories, solar PV included. Solar PV has no recycling target until 2034-35. Vapes and e-bikes are not listed. Producers meet targets by buying EPR certificates from registered recyclers, within a price band set in 2024."
      }
     ]
    ],
    [
     [
      {
       "t": "China.",
       "b": 1
      },
      {
       "t": " A 14-product treatment catalog (2014 edition), with tablets counted as computers. Producers have paid no levy since Jan 1, 2024; a central special fund (Cai Zi Huan [2024] No. 119) now pays recyclers for 2024–27."
      }
     ]
    ],
    [
     [
      {
       "t": "Others.",
       "b": 1
      },
      {
       "t": " Colombia's Res. 0851/2022 has 33 subcategories mapped to HS codes. Nigeria's S.I. 79/2022 has 10 categories, including PV panels and ATMs."
      }
     ]
    ]
   ]
  },
  {
   "k": "h",
   "level": 2,
   "text": "Product by product"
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
         "t": "Where it's in"
        }
       ]
      ],
      [
       [
        {
         "t": "Where it's out or unsettled"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "TVs, monitors, laptops"
        }
       ]
      ],
      [
       [
        {
         "t": "Every market with a rule"
        }
       ]
      ],
      [
       [
        {
         "t": "Missouri, Oklahoma and Virginia cover computers only (no TVs)"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Phones"
        }
       ]
      ],
      [
       [
        {
         "t": "Open-scope markets; India; Japan (designated product since Apr 1, 2026); Korea; Manitoba, Nova Scotia, New Brunswick, Newfoundland and Labrador, PEI; California via the battery-product fee"
        }
       ]
      ],
      [
       [
        {
         "t": "Most US states; Australia's NTCRS; NWT; Oregon (now fully excluded). Not named in Alberta's or Saskatchewan's current lists"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Large appliances and fridges/AC"
        }
       ]
      ],
      [
       [
        {
         "t": "EU and open-scope markets; Japan (4 items under the Home Appliance Recycling Act, with a disposal fee paid by the consumer); Quebec; Korea; Taiwan; India"
        }
       ]
      ],
      [
       [
        {
         "t": "US state laws (Massachusetts bans white goods from landfill); most Canadian provinces; Australia's NTCRS"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Small appliances"
        }
       ]
      ],
      [
       [
        {
         "t": "EU and open-scope markets; Canada: Alberta, Nova Scotia, New Brunswick, Newfoundland and Labrador, PEI, Yukon, BC"
        }
       ]
      ],
      [
       [
        {
         "t": "US state laws; Quebec electronics program; Australia's NTCRS"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Lamps"
        }
       ]
      ],
      [
       [
        {
         "t": "EU; UK (own category); South Africa (separate notice); Ontario; BC; Japan small appliances; Taiwan"
        }
       ]
      ],
      [
       [
        {
         "t": "Korea (excluded from the 2026 open scope); Brazil; most US laws (mercury lamp rules are separate)"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Solar PV"
        }
       ]
      ],
      [
       [
        {
         "t": "EU (own collection group in Germany); UK; India; Brazil; Chile (own category); Cambodia; Nigeria; Vietnam; Singapore (non-consumer); Washington's own program (plans 2030); NJ's act (conditional); NSW draft"
        }
       ]
      ],
      [
       [
        {
         "t": "Japan; Australia's NTCRS; Bangladesh; Alberta, Saskatchewan, Quebec and other provinces' lists; Kazakhstan"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Vapes"
        }
       ]
      ],
      [
       [
        {
         "t": "EU open scope; UK category 7.1 (from Aug 12, 2025); Germany (every seller takes back, from mid-2026); BC battery-containing category; Latvia €2/piece tax from Jul 15, 2026; single-use bans in FR (Feb 26, 2025) and BE (Jan 1, 2025)"
        }
       ]
      ],
      [
       [
        {
         "t": "India; Australia; most Canadian lists; California (excluded from the battery fee)"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "E-bikes, e-scooters"
        }
       ]
      ],
      [
       [
        {
         "t": "EU (non-type-approved two-wheelers); UK; Korea (from 2026); Singapore; Newfoundland and Labrador (Jun 1, 2026) and PEI (Oct 1, 2024)"
        }
       ]
      ],
      [
       [
        {
         "t": "India; Bangladesh; Uruguay; NSW (treated as batteries)"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Medical devices"
        }
       ]
      ],
      [
       [
        {
         "t": "EU (except implanted/infective); Japan small appliances; Nigeria; Colombia"
        }
       ]
      ],
      [
       [
        {
         "t": "Most US laws; Korea (infection-risk devices); Brazil; Uruguay"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Servers and networking"
        }
       ]
      ],
      [
       [
        {
         "t": "EU; UK; Korea; Newfoundland and Labrador; Ontario; Alberta (by weight band); Hawaii, NY, Illinois, DC (small-scale only)"
        }
       ]
      ],
      [
       [
        {
         "t": "Most US states; Japan; Singapore (non-consumer, self-funded)"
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
   "text": "Materials: hazardous-substance rules"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "RoHS-style limits (lead, mercury, cadmium, hexavalent chromium, PBB/PBDE, phthalates) work separately from take-back. Their scope can differ from the same market's recycling scope."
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
         "t": "Scope and dates"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "EU (RoHS 2011/65/EU) and Germany's ElektroStoffV"
        }
       ]
      ],
      [
       [
        {
         "t": "Open scope"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "China RoHS"
        }
       ]
      ],
      [
       [
        {
         "t": "MIIT Order 32 of 2016; the compliance-management catalogue was replaced by MIIT Announcement 2026 No. 11, applying from Aug 1, 2027"
        }
       ]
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
         "t": "Widens to open scope Jan 1, 2028"
        }
       ]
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
         "t": "Cabinet Resolution 10/2017 (in force Apr 28, 2017): limits for most products from Jan 1, 2018, medical and monitoring equipment from 2020, phthalates phased 2020–22"
        }
       ]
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
         "t": "SASO technical regulation (version 2, approved 2022), phased in by product group from 2022"
        }
       ]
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
         "t": "L.I. 2250 (in force Jan 6, 2017; kept in force by the Environmental Protection Act 2025)"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Côte d'Ivoire"
        }
       ]
      ],
      [
       [
        {
         "t": "Décret 2017-217"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Tanzania"
        }
       ]
      ],
      [
       [
        {
         "t": "GN 388/2021 (substance limits from May 14, 2027)"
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
     "t": "Labeling (the crossed-out wheeled bin) comes with most open-scope laws, and Georgia's decree spells it out. France adds a repairability index (2021) and a durability index (Décret 2024-316). The EU adds:"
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
       "t": "the Right to Repair Directive (EU) 2024/1799 (transposition Jul 31, 2026);"
      }
     ]
    ],
    [
     [
      {
       "t": "the common-charger Directive 2022/2380;"
      }
     ]
    ],
    [
     [
      {
       "t": "phone and tablet ecodesign rules, Reg. 2023/1670."
      }
     ]
    ]
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "US right-to-repair laws have their own product lists:"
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
       "t": "Minnesota (§325E.72, enacted 2023);"
      }
     ]
    ],
    [
     [
      {
       "t": "New York (2022);"
      }
     ]
    ],
    [
     [
      {
       "t": "Colorado;"
      }
     ]
    ],
    [
     [
      {
       "t": "California SB 244;"
      }
     ]
    ],
    [
     [
      {
       "t": "Oregon (applies Jul 1, 2027);"
      }
     ]
    ],
    [
     [
      {
       "t": "Texas (from Sep 1, 2026, $50+ wholesale; excludes game consoles and large appliances);"
      }
     ]
    ],
    [
     [
      {
       "t": "Washington (2025);"
      }
     ]
    ],
    [
     [
      {
       "t": "Kansas (from Jul 1, 2027)."
      }
     ]
    ]
   ]
  },
  {
   "k": "h",
   "level": 2,
   "text": "Rules by jurisdiction"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Each table lists only jurisdictions with a rule. \"In scope\" and \"Out (named)\" use the dive's fixed product vocabulary. \"Out (named)\" lists only what the law expressly excludes. A product in neither column isn't settled by the law."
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
     "t": "For every state without a rule we read the state code or the environment agency's e-waste page. Arkansas repealed its program in 2023 (Act 676). Montana's 2025 repeal (HB 26) ended a mercury-thermostat take-back, not an electronics law."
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
         "t": "Verdict"
        }
       ]
      ],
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
         "t": "In scope"
        }
       ]
      ],
      [
       [
        {
         "t": "Out (named)"
        }
       ]
      ],
      [
       [
        {
         "t": "Thresholds"
        }
       ]
      ],
      [
       [
        {
         "t": "Whose waste"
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
         "t": "California (US-CA)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "TVs, monitors, laptops, tablets, phones, wearables, audio"
        }
       ]
      ],
      [
       [
        {
         "t": "desktops, printers, vapes, medical"
        }
       ]
      ],
      [
       [
        {
         "t": "Covered electronic devices (CEDs): video display devices with screens over 4 in. diagonal (DTSC list). Covered…"
        }
       ]
      ],
      [
       [
        {
         "t": "any consumer purchase in CA (fee collected at retail sale); recycler payments for CEDs/CBEPs discarded in CA"
        }
       ]
      ],
      [
       [
        {
         "t": "consumers, via an advance recycling fee collected by retailers (CEW fee $4/$5/$6 by screen size; CBEP fee…"
        }
       ]
      ],
      [
       [
        {
         "t": "calrecycle.ca.gov",
         "href": "https://calrecycle.ca.gov/electronics/recyclingfee/"
        },
        {
         "t": " · "
        },
        {
         "t": "cdtfa.ca.gov",
         "href": "https://cdtfa.ca.gov/taxes-and-fees/covered-electronic-waste-recycling-fee/"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Colorado (US-CO)"
        }
       ]
      ],
      [
       [
        {
         "t": "partial"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "desktops, laptops, tablets, monitors, TVs, printers, peripherals, AV players/boxes"
        }
       ]
      ],
      [
       [
        {
         "t": "phones, large appliances, fridges/AC, medical"
        }
       ]
      ],
      [
       [
        {
         "t": "video displays and monitors > 4 in. diagonal"
        }
       ]
      ],
      [
       [
        {
         "t": "any person (landfill ban); counties may opt their residents out if no adequate recycling exists"
        }
       ]
      ],
      [
       [
        {
         "t": "no producer funding; generators pay recyclers"
        }
       ]
      ],
      [
       [
        {
         "t": "cdphe.colorado.gov",
         "href": "https://cdphe.colorado.gov/hm/info-landfill-operators-waste-haulers-electronic-waste"
        },
        {
         "t": " · "
        },
        {
         "t": "leg.colorado.gov",
         "href": "https://leg.colorado.gov/bills/hb24-1121"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Connecticut (US-CT)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "desktops, laptops, monitors, TVs, printers, tablets"
        }
       ]
      ],
      [
       [
        {
         "t": "phones, peripherals, AV players/boxes, large appliances, fridges/AC"
        }
       ]
      ],
      [
       [
        {
         "t": "telephones excluded unless video display area > 4 in. diagonal"
        }
       ]
      ],
      [
       [
        {
         "t": "households only (residents drop off up to 7 CEDs at a time); business, school, nonprofit and…"
        }
       ]
      ],
      [
       [
        {
         "t": "manufacturers: TVs by market-share sliding scale; computers/monitors/printers per pound billed by recyclers…"
        }
       ]
      ],
      [
       [
        {
         "t": "cga.ct.gov",
         "href": "https://www.cga.ct.gov/current/pub/chap_446n.htm"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "District of Columbia (US-DC)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "desktops, laptops, tablets, monitors, TVs, printers, peripherals, audio, AV players/boxes, game consoles, servers/network"
        }
       ]
      ],
      [
       [
        {
         "t": "phones, large appliances, fridges/AC, medical, instruments, vending"
        }
       ]
      ],
      [
       [
        {
         "t": "ERCC: laptops, tablets, e-readers, monitors and TVs > 6 in. screen; printers <= 100 lb; small-scale servers only"
        }
       ]
      ],
      [
       [
        {
         "t": "District households, small nonprofits and small businesses buying through retail"
        }
       ]
      ],
      [
       [
        {
         "t": "manufacturers meet a minimum collection share by weight or pay a $0.30/lb shortfall fee; registration…"
        }
       ]
      ],
      [
       [
        {
         "t": "code.dccouncil.gov",
         "href": "https://code.dccouncil.gov/us/dc/council/code/sections/8-1041.04"
        },
        {
         "t": " · "
        },
        {
         "t": "code.dccouncil.gov",
         "href": "https://code.dccouncil.gov/us/dc/council/code/sections/8-1041.07"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Hawaii (US-HI)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "desktops, laptops, tablets, monitors, TVs, printers, peripherals, AV players/boxes, audio, game consoles, cables/chargers, servers/network"
        }
       ]
      ],
      [
       [
        {
         "t": "phones, large appliances, fridges/AC"
        }
       ]
      ],
      [
       [
        {
         "t": "portable computers > 4 in. screen; TVs 9 in. or larger; routers/modems only if designed for household use; portable…"
        }
       ]
      ],
      [
       [
        {
         "t": "any electronic device used and discarded in HI (no household limit in statute)"
        }
       ]
      ],
      [
       [
        {
         "t": "manufacturers fully fund collection, transport and recycling under annual plans (since Jan 1, 2023) plus…"
        }
       ]
      ],
      [
       [
        {
         "t": "data.capitol.hawaii.gov",
         "href": "https://data.capitol.hawaii.gov/hrscurrent/Vol06_Ch0321-0344/HRS0339D/HRS_0339D-0022.htm"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Illinois (US-IL)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "desktops, laptops, tablets, monitors, TVs, printers, peripherals, AV players/boxes, game consoles, audio, servers/network"
        }
       ]
      ],
      [
       [
        {
         "t": "large appliances, fridges/AC, medical"
        }
       ]
      ],
      [
       [
        {
         "t": "small-scale servers only (desktop-form servers); portable music players only if battery powered with memory"
        }
       ]
      ],
      [
       [
        {
         "t": "residences for program years 2019-2026; from program year 2027 any person delivering 7 or fewer CEDs to a…"
        }
       ]
      ],
      [
       [
        {
         "t": "manufacturers (individually or via a manufacturer clearinghouse) fund transport and recycling to meet a…"
        }
       ]
      ],
      [
       [
        {
         "t": "ilga.gov",
         "href": "https://ilga.gov/Documents/legislation/ilcs/documents/041501510K1-5.htm"
        },
        {
         "t": " · "
        },
        {
         "t": "ilga.gov",
         "href": "https://ilga.gov/Documents/legislation/ilcs/documents/041501510K1-83.htm"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Indiana (US-IN)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "TVs, monitors, laptops, tablets, desktops, printers, peripherals, AV players/boxes"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "manufacturer obligation on video display devices (TVs, monitors, laptops, tablets, e-readers); collection also covers…"
        }
       ]
      ],
      [
       [
        {
         "t": "households, public and charter schools, small businesses"
        }
       ]
      ],
      [
       [
        {
         "t": "video display manufacturers: registration fee plus per-lb shortfall fee against a 60%-of-sales-weight…"
        }
       ]
      ],
      [
       [
        {
         "t": "in.gov",
         "href": "https://www.in.gov/idem/recycle/indiana-e-cycle/"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Kansas (US-KS)"
        }
       ]
      ],
      [
       [
        {
         "t": "partial"
        }
       ]
      ],
      [
       [
        {
         "t": "none"
        }
       ]
      ],
      [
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "kssos.org",
         "href": "https://kssos.org/publications/sessionlaws/2026/Chapter-99-HB-2700.html"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Massachusetts (US-MA)"
        }
       ]
      ],
      [
       [
        {
         "t": "partial"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "TVs, monitors, large appliances, fridges/AC"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "CRT ban covers any intact, broken or processed CRT glass from TVs, computer monitors and similar displays; flat panels…"
        }
       ]
      ],
      [
       [
        {
         "t": "all generators; enforced at landfills, combustors and transfer facilities"
        }
       ]
      ],
      [
       [
        {
         "t": "generators (no producer funding)"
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
         "t": "Maryland (US-MD)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "desktops, laptops, monitors, TVs, tablets"
        }
       ]
      ],
      [
       [
        {
         "t": "printers, peripherals, large appliances"
        }
       ]
      ],
      [
       [
        {
         "t": "computer or video display device with screen > 4 in. diagonal"
        }
       ]
      ],
      [
       [
        {
         "t": "not limited by user type in the statute"
        }
       ]
      ],
      [
       [
        {
         "t": "manufacturers via registration fees into the State Recycling Trust Fund (county collection grants); lower…"
        }
       ]
      ],
      [
       [
        {
         "t": "mgaleg.maryland.gov",
         "href": "https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=gen&section=9-1728&enactments=false"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Maine (US-ME)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "TVs, monitors, laptops, tablets, printers, game consoles"
        }
       ]
      ],
      [
       [
        {
         "t": "large appliances, medical, phones"
        }
       ]
      ],
      [
       [
        {
         "t": "flat panel / CRT / video display devices > 4 in. diagonal containing circuit boards; desktop printers <= 100 lb (incl.…"
        }
       ]
      ],
      [
       [
        {
         "t": "households; 501(c)(3) nonprofits and businesses with <=100 employees; primary and secondary schools"
        }
       ]
      ],
      [
       [
        {
         "t": "manufacturers, by national market share, for consolidation, transport and recycling; municipalities deliver…"
        }
       ]
      ],
      [
       [
        {
         "t": "legislature.maine.gov",
         "href": "https://legislature.maine.gov/statutes/38/title38sec1610.html"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Michigan (US-MI)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "desktops, laptops, monitors, printers, TVs, tablets"
        }
       ]
      ],
      [
       [
        {
         "t": "phones, peripherals"
        }
       ]
      ],
      [
       [
        {
         "t": "video display devices: screen 4 in. or larger with a tuner"
        }
       ]
      ],
      [
       [
        {
         "t": "consumers: persons using devices primarily for personal or small-business purposes"
        }
       ]
      ],
      [
       [
        {
         "t": "manufacturers run free takeback programs; $3,000 annual registration fee funds DEQ/EGLE administration"
        }
       ]
      ],
      [
       [
        {
         "t": "legislature.mi.gov",
         "href": "https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-324-17303"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Minnesota (US-MN)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "TVs, monitors, desktops, laptops, tablets, peripherals, printers, AV players/boxes"
        }
       ]
      ],
      [
       [
        {
         "t": "phones, large appliances, fridges/AC"
        }
       ]
      ],
      [
       [
        {
         "t": "video display devices = TVs and monitors with CRT or flat panel screen, any size, marketed for household use"
        }
       ]
      ],
      [
       [
        {
         "t": "households only"
        }
       ]
      ],
      [
       [
        {
         "t": "video display manufacturers: $2,500 registration plus a variable recycling fee per lb of shortfall against…"
        }
       ]
      ],
      [
       [
        {
         "t": "revisor.mn.gov",
         "href": "https://www.revisor.mn.gov/statutes/cite/115A.1314"
        },
        {
         "t": " · "
        },
        {
         "t": "revisor.mn.gov",
         "href": "https://www.revisor.mn.gov/statutes/cite/115A.9565"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Missouri (US-MO)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "desktops, laptops, monitors"
        }
       ]
      ],
      [
       [
        {
         "t": "TVs"
        }
       ]
      ],
      [
       [
        {
         "t": "monitors and other display devices only if they contain no tuner (TVs excluded)"
        }
       ]
      ],
      [
       [
        {
         "t": "consumers: individuals using equipment bought primarily for personal or home business use"
        }
       ]
      ],
      [
       [
        {
         "t": "manufacturers (free take-back/recovery plans; no state fee)"
        }
       ]
      ],
      [
       [
        {
         "t": "revisor.mo.gov",
         "href": "https://revisor.mo.gov/main/OneSection.aspx?section=260.1053"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "North Carolina (US-NC)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "desktops, laptops, monitors, printers, TVs"
        }
       ]
      ],
      [
       [
        {
         "t": "peripherals, phones, servers/network, large appliances, medical"
        }
       ]
      ],
      [
       [
        {
         "t": "TVs: viewable screen 9 in. or larger; computer peripherals included except keyboards and mice"
        }
       ]
      ],
      [
       [
        {
         "t": "consumers: occupants of dwellings for personal/home-business use, plus nonprofits with fewer than 10 employees"
        }
       ]
      ],
      [
       [
        {
         "t": "computer manufacturers fund own recycling plans; TV manufacturers recycle market share; both pay state…"
        }
       ]
      ],
      [
       [
        {
         "t": "ncleg.gov",
         "href": "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_130A/GS_130A-309.134.html"
        },
        {
         "t": " · "
        },
        {
         "t": "ncleg.gov",
         "href": "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_130A/GS_130A-309.135.html"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "New Hampshire (US-NH)"
        }
       ]
      ],
      [
       [
        {
         "t": "partial"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "desktops, laptops, tablets, monitors, peripherals, printers, TVs, phones, AV players/boxes"
        }
       ]
      ],
      [
       [
        {
         "t": "large appliances, fridges/AC, servers/network, medical"
        }
       ]
      ],
      [
       [
        {
         "t": "video display devices: screens greater than 4 in. diagonal"
        }
       ]
      ],
      [
       [
        {
         "t": "all (disposal ban applies to any person)"
        }
       ]
      ],
      [
       [
        {
         "t": "n/a (no EPR; disposal ban only)"
        }
       ]
      ],
      [
       [
        {
         "t": "gc.nh.gov",
         "href": "https://gc.nh.gov/rsa/html/X/149-M/149-M-27.htm"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "New Jersey (US-NJ)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "desktops, laptops, monitors, printers, TVs"
        }
       ]
      ],
      [
       [
        {
         "t": "phones, large appliances, small appliances, medical, servers/network"
        }
       ]
      ],
      [
       [
        {
         "t": "monitors, portable computers and TVs: viewable area greater than 4 in. diagonal; printers and fax machines: desktop…"
        }
       ]
      ],
      [
       [
        {
         "t": "consumers: persons, State entities, school districts and local governments buying at retail; business…"
        }
       ]
      ],
      [
       [
        {
         "t": "manufacturers, by return-share/market-share collection obligations plus $5,000 registration fee"
        }
       ]
      ],
      [
       [
        {
         "t": "pub.njleg.gov",
         "href": "https://pub.njleg.gov/bills/2016/PL16/87_.HTM"
        },
        {
         "t": " · "
        },
        {
         "t": "nj.gov",
         "href": "https://www.nj.gov/dep/dshw/ewaste/legislation.html"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "New York (US-NY)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "desktops, laptops, tablets, monitors, peripherals, printers, TVs, AV players/boxes, game consoles, audio, servers/network"
        }
       ]
      ],
      [
       [
        {
         "t": "phones, large appliances, fridges/AC, medical"
        }
       ]
      ],
      [
       [
        {
         "t": "monitors and TVs: viewable area greater than 4 in. diagonal; printers and document scanners of 100 lb or more…"
        }
       ]
      ],
      [
       [
        {
         "t": "all consumers located in the state (individuals, businesses, nonprofits, schools, government);…"
        }
       ]
      ],
      [
       [
        {
         "t": "manufacturers, by market-share collection goals; per-lb shortfall surcharge; $5,000 registration fee"
        }
       ]
      ],
      [
       [
        {
         "t": "nysenate.gov",
         "href": "https://www.nysenate.gov/legislation/laws/ENV/27-2601"
        },
        {
         "t": " · "
        },
        {
         "t": "nysenate.gov",
         "href": "https://www.nysenate.gov/legislation/laws/GBS/399-NN"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Oklahoma (US-OK)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "desktops, laptops, monitors"
        }
       ]
      ],
      [
       [
        {
         "t": "TVs, phones, medical"
        }
       ]
      ],
      [
       [
        {
         "t": "none stated for monitors; minor manufacturers 51-999 devices/yr, major 1,000+ (fee tiers)"
        }
       ]
      ],
      [
       [
        {
         "t": "consumers (definition not confirmed on DEQ page)"
        }
       ]
      ],
      [
       [
        {
         "t": "manufacturers: recovery plans plus annual fee by size tier"
        }
       ]
      ],
      [
       [
        {
         "t": "oklahoma.gov",
         "href": "https://oklahoma.gov/deq/divisions/land-protection/sust-materials-management/recycling/electronics-recycling/ocera.html"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Oregon (US-OR)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "desktops, laptops, tablets, monitors, TVs, peripherals, printers, AV players/boxes, game consoles, audio, servers/network"
        }
       ]
      ],
      [
       [
        {
         "t": "phones, large appliances, fridges/AC, small appliances, medical"
        }
       ]
      ],
      [
       [
        {
         "t": "monitors and portable computers: viewable area greater than 4 in. diagonal"
        }
       ]
      ],
      [
       [
        {
         "t": "households, businesses and nonprofits with 10 or fewer employees, or anyone giving 7 or fewer devices at a…"
        }
       ]
      ],
      [
       [
        {
         "t": "manufacturers through electronics producer responsibility organizations (EPROs) from Jan 1, 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "olis.oregonlegislature.gov",
         "href": "https://olis.oregonlegislature.gov/liz/2023R1/Downloads/MeasureDocument/HB3220/Enrolled"
        },
        {
         "t": " · "
        },
        {
         "t": "olis.oregonlegislature.gov",
         "href": "https://olis.oregonlegislature.gov/liz/2024R1/Downloads/MeasureDocument/SB1596/Enrolled"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Pennsylvania (US-PA)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "desktops, laptops, monitors, peripherals, printers, TVs"
        }
       ]
      ],
      [
       [
        {
         "t": "phones, large appliances, fridges/AC, medical, servers/network"
        }
       ]
      ],
      [
       [
        {
         "t": "TVs: viewable screen 4 in. or larger; notebook displays greater than 4 in."
        }
       ]
      ],
      [
       [
        {
         "t": "consumers: dwelling occupants using devices for personal or small-business use (small business = 50 or fewer…"
        }
       ]
      ],
      [
       [
        {
         "t": "manufacturers, by market share (obligated share by weight), plus $5,000 registration fee"
        }
       ]
      ],
      [
       [
        {
         "t": "palegis.us",
         "href": "https://www.palegis.us/statutes/unconsolidated/law-information/view-statute?txtType=PDF&SessYr=2010&ActNum=0108.&SessInd=0"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Rhode Island (US-RI)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "desktops, laptops, tablets, monitors, TVs"
        }
       ]
      ],
      [
       [
        {
         "t": "phones, audio, medical, large appliances"
        }
       ]
      ],
      [
       [
        {
         "t": "viewable area greater than 9 in. diagonal; notebook displays greater than 9 in.; printers count only if/once printers…"
        }
       ]
      ],
      [
       [
        {
         "t": "consumers (not defined in §23-24.10-3; not confirmed)"
        }
       ]
      ],
      [
       [
        {
         "t": "manufacturers (registration and recycling obligations)"
        }
       ]
      ],
      [
       [
        {
         "t": "webserver.rilegislature.gov",
         "href": "https://webserver.rilegislature.gov/Statutes/TITLE23/23-24.10/23-24.10-3.htm"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "South Carolina (US-SC)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "desktops, laptops, tablets, monitors, printers, TVs"
        }
       ]
      ],
      [
       [
        {
         "t": "phones, game consoles, large appliances, fridges/AC, medical, servers/network"
        }
       ]
      ],
      [
       [
        {
         "t": "TV and monitor screens greater than 4 in.; notebook displays greater than 4 in.; tablet touch screens greater than 6…"
        }
       ]
      ],
      [
       [
        {
         "t": "consumers: dwelling occupants using devices for personal or home-business use"
        }
       ]
      ],
      [
       [
        {
         "t": "manufacturers via manufacturer electronic waste programs (from program year 2023) plus $3,500 annual…"
        }
       ]
      ],
      [
       [
        {
         "t": "scstatehouse.gov",
         "href": "https://www.scstatehouse.gov/code/t48c060.php"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Texas (US-TX)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "desktops, laptops, monitors, TVs"
        }
       ]
      ],
      [
       [
        {
         "t": "phones"
        }
       ]
      ],
      [
       [
        {
         "t": "TVs: direct-view or projection with viewable screen 9 in. or larger, plus computer-peripheral displays with a TV…"
        }
       ]
      ],
      [
       [
        {
         "t": "consumers: individuals using equipment bought primarily for personal or home-business use"
        }
       ]
      ],
      [
       [
        {
         "t": "computer manufacturers: free individual take-back programs; TV manufacturers: recycling programs with TCEQ…"
        }
       ]
      ],
      [
       [
        {
         "t": "statutes.capitol.texas.gov",
         "href": "https://statutes.capitol.texas.gov/Docs/HS/htm/HS.361.htm"
        },
        {
         "t": " · "
        },
        {
         "t": "capitol.texas.gov",
         "href": "https://capitol.texas.gov/tlodocs/89R/billtext/html/HB03229F.htm"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Utah (US-UT)"
        }
       ]
      ],
      [
       [
        {
         "t": "partial"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "desktops, laptops, tablets, monitors, TVs, peripherals, printers"
        }
       ]
      ],
      [
       [
        {
         "t": "servers/network"
        }
       ]
      ],
      [
       [
        {
         "t": "none"
        }
       ]
      ],
      [
       [
        {
         "t": "consumers: persons using devices bought primarily for personal or home-business use"
        }
       ]
      ],
      [
       [
        {
         "t": "manufacturers fund only reporting and public education; no collection financing duty"
        }
       ]
      ],
      [
       [
        {
         "t": "le.utah.gov",
         "href": "https://le.utah.gov/xcode/Title19/Chapter6/C19-6-S1202_2025050720250507.html"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Virginia (US-VA)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "desktops, laptops, monitors"
        }
       ]
      ],
      [
       [
        {
         "t": "TVs, large appliances, fridges/AC, medical, servers/network"
        }
       ]
      ],
      [
       [
        {
         "t": "no screen-size limits; applies to manufacturers of more than 500 units"
        }
       ]
      ],
      [
       [
        {
         "t": "consumers: individuals using computer equipment bought primarily for personal or home-business use"
        }
       ]
      ],
      [
       [
        {
         "t": "manufacturers (free individual take-back programs; no state fee found)"
        }
       ]
      ],
      [
       [
        {
         "t": "law.lis.virginia.gov",
         "href": "https://law.lis.virginia.gov/vacode/title10.1/chapter14/section10.1-1425.27/"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Vermont (US-VT)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "desktops, laptops, tablets, monitors, printers, peripherals, TVs"
        }
       ]
      ],
      [
       [
        {
         "t": "phones, audio, large appliances, fridges/AC, instruments, medical, servers/network"
        }
       ]
      ],
      [
       [
        {
         "t": "TVs: viewable area greater than 4 in. diagonal; printers: desktop/work-surface units only (floor-standing, POS…"
        }
       ]
      ],
      [
       [
        {
         "t": "covered entities: households, charities, school districts, businesses with 10 or fewer employees; 7 or fewer…"
        }
       ]
      ],
      [
       [
        {
         "t": "manufacturers, by market share (weight); registration fee $5,000 base / $1,250 small manufacturer (per prod)"
        }
       ]
      ],
      [
       [
        {
         "t": "legislature.vermont.gov",
         "href": "https://legislature.vermont.gov/statutes/section/10/166/07551"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Washington (US-WA)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "desktops, laptops, monitors, TVs, solar PV"
        }
       ]
      ],
      [
       [
        {
         "t": "phones, instruments, medical, large appliances, fridges/AC"
        }
       ]
      ],
      [
       [
        {
         "t": "monitors and TVs: viewable area greater than 4 in. diagonal"
        }
       ]
      ],
      [
       [
        {
         "t": "covered entities: households, charities, school districts, small businesses (<50 employees), small…"
        }
       ]
      ],
      [
       [
        {
         "t": "manufacturers via the Washington Materials Management and Financing Authority (standard plan) or independent…"
        }
       ]
      ],
      [
       [
        {
         "t": "app.leg.wa.gov",
         "href": "https://app.leg.wa.gov/RCW/default.aspx?cite=70A.500.020"
        },
        {
         "t": " · "
        },
        {
         "t": "app.leg.wa.gov",
         "href": "https://app.leg.wa.gov/RCW/default.aspx?cite=70A.510&full=true"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Wisconsin (US-WI)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "desktops, laptops, monitors, TVs, printers, peripherals, AV players/boxes"
        }
       ]
      ],
      [
       [
        {
         "t": "large appliances, fridges/AC"
        }
       ]
      ],
      [
       [
        {
         "t": "TVs and monitors: screen at least 7 in. longest diagonal; printers: desktop/work-surface units only (floor-standing,…"
        }
       ]
      ],
      [
       [
        {
         "t": "households and covered schools (public, charter, private and tribal K-12)"
        }
       ]
      ],
      [
       [
        {
         "t": "manufacturers: registration fee plus recycling targets by sales weight with shortfall fees"
        }
       ]
      ],
      [
       [
        {
         "t": "docs.legis.wisconsin.gov",
         "href": "https://docs.legis.wisconsin.gov/statutes/statutes/287/ii/17"
        },
        {
         "t": " · "
        },
        {
         "t": "docs.legis.wisconsin.gov",
         "href": "https://docs.legis.wisconsin.gov/statutes/statutes/287"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "West Virginia (US-WV)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "TVs, desktops, laptops, monitors"
        }
       ]
      ],
      [
       [
        {
         "t": "large appliances, medical, servers/network"
        }
       ]
      ],
      [
       [
        {
         "t": "screen greater than 4 in. diagonal"
        }
       ]
      ],
      [
       [
        {
         "t": "not defined in §22-15A-2 (manufacturer registration regime; grants fund county/municipal collection)"
        }
       ]
      ],
      [
       [
        {
         "t": "manufacturers: registration fees (lower if they run a takeback program); fees fund CED collection grants"
        }
       ]
      ],
      [
       [
        {
         "t": "code.wvlegislature.gov",
         "href": "https://code.wvlegislature.gov/22-15A-25/"
        },
        {
         "t": " · "
        },
        {
         "t": "code.wvlegislature.gov",
         "href": "https://code.wvlegislature.gov/22-15A-22/"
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
     "t": "No rule found: US, Alaska, Alabama, Arkansas, Arizona, Delaware, Florida, Georgia, Iowa, Idaho, Kentucky, Louisiana, Mississippi, Montana, North Dakota, Nebraska, New Mexico, Nevada, Ohio, South Dakota, Tennessee, Wyoming."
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
     "t": "Federal Canada regulates cross-border movement of hazardous waste (SOR/2021-25), not take-back; the programs are provincial. Saskatchewan's new regulation took effect Sep 4, 2025, PEI's wider list applies from Aug 1, 2027, and BC adds decorations, accessories and battery-containing products in 2026–27. Mexico's scope is NOM-161's list of technological waste and appliances; the 2026 Circular Economy Law (LGEC) creates producer responsibility, but sector duties start only when rules are issued."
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
         "t": "Verdict"
        }
       ]
      ],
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
         "t": "In scope"
        }
       ]
      ],
      [
       [
        {
         "t": "Out (named)"
        }
       ]
      ],
      [
       [
        {
         "t": "Thresholds"
        }
       ]
      ],
      [
       [
        {
         "t": "Whose waste"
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
         "t": "CA"
        }
       ]
      ],
      [
       [
        {
         "t": "partial"
        }
       ]
      ],
      [
       [
        {
         "t": "none"
        }
       ]
      ],
      [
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "canada.ca",
         "href": "https://www.canada.ca/en/environment-climate-change/services/managing-reducing-waste/cross-border-regulations/cross-border.html"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Alberta (CA-AB)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "desktops, laptops, tablets, TVs, monitors, printers, servers/network, small appliances, AV players/boxes, audio, game consoles, toys, tools, wearables, phones, instruments"
        }
       ]
      ],
      [
       [
        {
         "t": "large appliances, medical, vapes"
        }
       ]
      ],
      [
       [
        {
         "t": "Fee bands: displays <30 in. / >=30 in.; telecom/IT <2 kg, 2-50 kg, >50-200 kg; printers <1,000 kg; 'designated very…"
        }
       ]
      ],
      [
       [
        {
         "t": "all electronics 'whether intended for consumer, industrial or commercial use' (fee schedule preamble)"
        }
       ]
      ],
      [
       [
        {
         "t": "consumers via environmental fee remitted by suppliers to the Alberta Recycling Management Authority (ARMA),…"
        }
       ]
      ],
      [
       [
        {
         "t": "files.albertarecycling.ca",
         "href": "https://files.albertarecycling.ca/Electronics_Products-Definitions-and-Fees.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "British Columbia (CA-BC)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "everything electrical (incl. e-bikes)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "tools: large-scale stationary industrial tools excluded; desktop printer = paper width <=8.5 in.; decorations/signs…"
        }
       ]
      ],
      [
       [
        {
         "t": "all products a producer sells, distributes or uses in a commercial enterprise in BC"
        }
       ]
      ],
      [
       [
        {
         "t": "producers via approved EPR plans (agencies such as EPRA, Product Care, MARR, Call2Recycle)"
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
         "t": "Manitoba (CA-MB)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "TVs, desktops, laptops, tablets, monitors, printers, peripherals, phones, AV players/boxes, audio, small appliances"
        }
       ]
      ],
      [
       [
        {
         "t": "game consoles, wearables, large appliances, fridges/AC, lamps, tools, solar PV, vapes, e-bikes/scooters, toys, medical, servers/network"
        }
       ]
      ],
      [
       [
        {
         "t": "display EHF bands <=29 in., 30-45, 46-64, >=65 in.; small_appliance = countertop microwave ovens only (s.2(h); EPRA…"
        }
       ]
      ],
      [
       [
        {
         "t": "all designated material supplied for consumption in MB (steward = first person supplying in MB in the course…"
        }
       ]
      ],
      [
       [
        {
         "t": "consumers via visible EHF remitted by stewards to EPRA Manitoba"
        }
       ]
      ],
      [
       [
        {
         "t": "web2.gov.mb.ca",
         "href": "https://web2.gov.mb.ca/laws/regs/current/_pdf-regs.php?reg=17/2010"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "New Brunswick (CA-NB)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "TVs, desktops, laptops, tablets, monitors, printers, peripherals, audio, AV players/boxes, phones, game consoles, small appliances, instruments, wearables"
        }
       ]
      ],
      [
       [
        {
         "t": "fridges/AC, large appliances, lamps, tools, solar PV, vapes, e-bikes/scooters"
        }
       ]
      ],
      [
       [
        {
         "t": "display steward-fee bands <=29 in., 30-45, 46-64, >=65 in."
        }
       ]
      ],
      [
       [
        {
         "t": "products intended for consumer, industrial or commercial use (s.55)"
        }
       ]
      ],
      [
       [
        {
         "t": "producers via EPRA New Brunswick steward fees (EPR)"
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
         "t": "Newfoundland and Labrador (CA-NL)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "desktops, laptops, tablets, TVs, monitors, printers, peripherals, AV players/boxes, game consoles, audio, phones, small appliances, toys, servers/network, e-bikes/scooters, tools, wearables, instruments"
        }
       ]
      ],
      [
       [
        {
         "t": "large appliances, fridges/AC, lamps, solar PV, vapes, medical"
        }
       ]
      ],
      [
       [
        {
         "t": "any product >200 kg, professionally installed, or not readily de-installable excluded; IT and telecom equipment…"
        }
       ]
      ],
      [
       [
        {
         "t": "all obligated products supplied in NL"
        }
       ]
      ],
      [
       [
        {
         "t": "producers via EPRA NL steward fees, under MMSB oversight"
        }
       ]
      ],
      [
       [
        {
         "t": "assembly.nl.ca",
         "href": "https://www.assembly.nl.ca/Legislation/sr/regulations/rc030059.htm"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Nova Scotia (CA-NS)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "desktops, laptops, tablets, TVs, monitors, printers, peripherals, AV players/boxes, game consoles, audio, phones, small appliances, wearables, instruments, lamps"
        }
       ]
      ],
      [
       [
        {
         "t": "large appliances, fridges/AC, tools, solar PV, vapes, e-bikes/scooters, medical"
        }
       ]
      ],
      [
       [
        {
         "t": "display EHF bands <=29 in., 30-45, 46-64, >=65 in.; instrument = devices for measuring time and scales only (Sch. C,…"
        }
       ]
      ],
      [
       [
        {
         "t": "all obligated products supplied in NS"
        }
       ]
      ],
      [
       [
        {
         "t": "consumers via visible EHF remitted by stewards to EPRA Nova Scotia"
        }
       ]
      ],
      [
       [
        {
         "t": "novascotia.ca",
         "href": "https://novascotia.ca/just/regulations/regs/envsolid.htm"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Northwest Territories (CA-NT)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "desktops, servers/network, laptops, tablets, monitors, TVs, printers"
        }
       ]
      ],
      [
       [
        {
         "t": "phones, audio, AV players/boxes, game consoles, small appliances, large appliances, fridges/AC, lamps, tools, toys"
        }
       ]
      ],
      [
       [
        {
         "t": "display bands <30 in., 30-45 in., >45 in.; floor-standing printing devices under 1,000 kg; devices that cannot operate…"
        }
       ]
      ],
      [
       [
        {
         "t": "all distributors of new electronics in the NWT"
        }
       ]
      ],
      [
       [
        {
         "t": "surcharge (environmental handling fee) paid by distributors into the territorial Environment Fund; ARMA…"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/nwt154481.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Ontario (CA-ON)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "categories"
        }
       ]
      ],
      [
       [
        {
         "t": "desktops, laptops, tablets, monitors, TVs, printers, peripherals, phones, AV players/boxes, audio, game consoles, cables/chargers, wearables, servers/network, lamps"
        }
       ]
      ],
      [
       [
        {
         "t": "small appliances, large appliances, fridges/AC, tools, toys"
        }
       ]
      ],
      [
       [
        {
         "t": "equipment over 250 kg excluded"
        }
       ]
      ],
      [
       [
        {
         "t": "ITT/AV supplied into any sector, incl. business, commercial, industrial, institutional and hospital"
        }
       ]
      ],
      [
       [
        {
         "t": "producers (individual producer responsibility, typically via PROs) registered with RPRA"
        }
       ]
      ],
      [
       [
        {
         "t": "rpra.ca",
         "href": "https://rpra.ca/programs/ittav/"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Prince Edward Island (CA-PE)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "desktops, laptops, tablets, TVs, monitors, printers, peripherals, AV players/boxes, game consoles, audio, phones, small appliances, e-bikes/scooters, instruments, wearables, toys"
        }
       ]
      ],
      [
       [
        {
         "t": "large appliances, fridges/AC, lamps, solar PV, vapes, medical"
        }
       ]
      ],
      [
       [
        {
         "t": "display EHF bands <=29 in., 30-45, 46-64, >=65 in.; e-bikes up to 200 kg; e-scooters and fitness devices split at 20…"
        }
       ]
      ],
      [
       [
        {
         "t": "all obligated products supplied in PEI"
        }
       ]
      ],
      [
       [
        {
         "t": "consumers via visible EHF remitted to EPRA PEI"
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
         "t": "Quebec (CA-QC)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "categories"
        }
       ]
      ],
      [
       [
        {
         "t": "desktops, laptops, tablets, monitors, TVs, printers, phones, wearables, AV players/boxes, game consoles, audio, peripherals, cables/chargers, servers/network, large appliances, fridges/AC, vending, lamps"
        }
       ]
      ],
      [
       [
        {
         "t": "small appliances, tools, solar PV, e-bikes/scooters, medical"
        }
       ]
      ],
      [
       [
        {
         "t": "electronics: products designed exclusively for ICI use excluded (so it_business only for routers/servers not…"
        }
       ]
      ],
      [
       [
        {
         "t": "electronics: consumer products only (products designed exclusively for industrial, commercial or…"
        }
       ]
      ],
      [
       [
        {
         "t": "producers (enterprises marketing the products) via recovery programs: EPRA-Quebec for electronics (per-unit…"
        }
       ]
      ],
      [
       [
        {
         "t": "legisquebec.gouv.qc.ca",
         "href": "https://www.legisquebec.gouv.qc.ca/en/document/cr/Q-2,%20r.%2040.1"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Saskatchewan (CA-SK)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "desktops, laptops, tablets, TVs, monitors, printers, peripherals, AV players/boxes, game consoles, audio, wearables, phones, tools, small appliances, instruments, medical"
        }
       ]
      ],
      [
       [
        {
         "t": "servers/network, large appliances, fridges/AC, lamps, solar PV, vapes, e-bikes/scooters, toys"
        }
       ]
      ],
      [
       [
        {
         "t": "display EHF bands <=29 in., 30-45, 46-64, >=65 in.; excluded (s.2(2)): products not needing electrical/battery power,…"
        }
       ]
      ],
      [
       [
        {
         "t": "all products in the obligated categories supplied in SK (steward = brand owner/first importer); collection…"
        }
       ]
      ],
      [
       [
        {
         "t": "consumers via a visible Environmental Handling Fee (EHF) remitted by stewards to EPRA Saskatchewan"
        }
       ]
      ],
      [
       [
        {
         "t": "publications.saskatchewan.ca",
         "href": "https://publications.saskatchewan.ca/api/v1/products/127046/formats/149688/download"
        },
        {
         "t": " · "
        },
        {
         "t": "recyclemy-assets.com",
         "href": "https://www.recyclemy-assets.com/1780319839-epra-sk-obligated-products-definitions-june-2026.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Yukon (CA-YT)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "desktops, laptops, tablets, peripherals, printers, TVs, monitors, phones, audio, AV players/boxes, small appliances, instruments"
        }
       ]
      ],
      [
       [
        {
         "t": "large appliances, fridges/AC, tools, toys, lamps, solar PV, vapes, e-bikes/scooters, medical"
        }
       ]
      ],
      [
       [
        {
         "t": "display surcharge bands <=29 in. ($14), 30-45 in. ($24), >=46 in. ($56); instrument = time measurement devices…"
        }
       ]
      ],
      [
       [
        {
         "t": "all designated materials supplied in Yukon"
        }
       ]
      ],
      [
       [
        {
         "t": "surcharge paid by the first producer to the Minister (Recycling Fund), passed on at point of sale; program…"
        }
       ]
      ],
      [
       [
        {
         "t": "laws.yukon.ca",
         "href": "https://laws.yukon.ca/cms/images/LEGISLATION/regs/oic2003_184.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Mexico (MX)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "desktops, laptops, phones, monitors, TVs, audio, cables/chargers, printers, fridges/AC, large appliances"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "management-plan duty applies to producers/importers/distributors of listed products regardless of volume; large…"
        }
       ]
      ],
      [
       [
        {
         "t": "producers, importers, exporters, marketers and distributors of listed products, plus large generators…"
        }
       ]
      ],
      [
       [
        {
         "t": "producers/importers via registered management plans (planes de manejo); no fee set by law"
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
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "No rule found: Nunavut."
    }
   ]
  },
  {
   "k": "h",
   "level": 3,
   "text": "Europe"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Every EU member state follows the directive's open scope; the table's thresholds and payer columns are where they differ. Bosnia and Herzegovina covers the Federation only. Albania's 2025 integrated waste law (Law 57/2025) is new; its electronics provisions are not yet in force."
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
         "t": "Verdict"
        }
       ]
      ],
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
         "t": "In scope"
        }
       ]
      ],
      [
       [
        {
         "t": "Out (named)"
        }
       ]
      ],
      [
       [
        {
         "t": "Thresholds"
        }
       ]
      ],
      [
       [
        {
         "t": "Whose waste"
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
         "t": "AT"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "everything electrical"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Anhang 1a categories from Aug 15, 2018 (as WEEE); 0:1 take-back for very small devices (<=25 cm) at shops >=25 m2"
        }
       ]
      ],
      [
       [
        {
         "t": "all; household vs commercial split (§ 3 Z 7); PV modules always treated as commercial EEE"
        }
       ]
      ],
      [
       [
        {
         "t": "producers via collection and recovery systems coordinated by the Elektroaltgeräte Koordinierungsstelle…"
        }
       ]
      ],
      [
       [
        {
         "t": "ris.bka.gv.at",
         "href": "https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20004052"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Bosnia and Herzegovina (BA)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "categories"
        }
       ]
      ],
      [
       [
        {
         "t": "TVs, monitors, desktops, laptops, phones, printers, peripherals, AV players/boxes, game consoles, audio, small appliances, large appliances, fridges/AC, lamps, tools, toys, medical, instruments, vending, servers/network"
        }
       ]
      ],
      [
       [
        {
         "t": "large stationary industrial tools, medical devices that may cause radiation or infection"
        }
       ]
      ],
      [
       [
        {
         "t": "10 classes (Prilog 1) with subclasses 1a cooling, 3a monitors, 4a TVs, 5a gas-discharge lamps; FBiH entity only"
        }
       ]
      ],
      [
       [
        {
         "t": "producers and importers placing EEE on the FBiH market"
        }
       ]
      ],
      [
       [
        {
         "t": "producers/importers: general fee to the FBiH Environmental Protection Fund plus a WEEE management fee unless…"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/bih149213.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "BE"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "everything electrical"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "WEEE 6 categories (screens >100 cm2; large >50 cm; small/IT <=50 cm); open scope since Aug 15, 2018"
        }
       ]
      ],
      [
       [
        {
         "t": "all; household and professional EEE, run regionally (Flanders, Wallonia, Brussels) with one PRO, Recupel"
        }
       ]
      ],
      [
       [
        {
         "t": "producers via Recupel contribution per appliance (published appliance list, updated yearly)"
        }
       ]
      ],
      [
       [
        {
         "t": "recupel.be",
         "href": "https://www.recupel.be/en/place-appliances-market/what-recupel-contribution"
        },
        {
         "t": " · "
        },
        {
         "t": "recupel.be",
         "href": "https://www.recupel.be/en/place-appliances-market/take-back-obligation"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "BG"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "everything electrical"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "WEEE 6 categories (screens >100 cm2; large >50 cm; small/IT <=50 cm); open scope since Aug 15, 2018"
        }
       ]
      ],
      [
       [
        {
         "t": "all"
        }
       ]
      ],
      [
       [
        {
         "t": "producers via collective recovery organisations; otherwise product fee paid to the Enterprise for Management…"
        }
       ]
      ],
      [
       [
        {
         "t": "eur-lex.europa.eu",
         "href": "https://eur-lex.europa.eu/legal-content/EN/NIM/?uri=CELEX:32012L0019"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "CH"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "TVs, monitors, desktops, laptops, tablets, phones, printers, peripherals, AV players/boxes, game consoles, audio, small appliances, large appliances, fridges/AC, lamps, tools, toys, servers/network, cables/chargers"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "no size thresholds; until the DETEC departmental ordinance under VREG Art. 2(4) takes effect, the transitional list in…"
        }
       ]
      ],
      [
       [
        {
         "t": "all end users (households and businesses) may return devices free to sellers and manufacturers/importers"
        }
       ]
      ],
      [
       [
        {
         "t": "voluntary advance recycling contribution (vRB) charged by manufacturers/importers through private systems…"
        }
       ]
      ],
      [
       [
        {
         "t": "fedlex.admin.ch",
         "href": "https://www.fedlex.admin.ch/eli/cc/2021/633/de"
        },
        {
         "t": " · "
        },
        {
         "t": "fedlex.admin.ch",
         "href": "https://www.fedlex.admin.ch/eli/cc/2021/731/de"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "CY"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "everything electrical"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "WEEE 6 categories (screens >100 cm2; large >50 cm; small/IT <=50 cm); open scope since Aug 15, 2018"
        }
       ]
      ],
      [
       [
        {
         "t": "all"
        }
       ]
      ],
      [
       [
        {
         "t": "producers via a collective system"
        }
       ]
      ],
      [
       [
        {
         "t": "cylaw.org",
         "href": "https://www.cylaw.org/KDP/data/2015_1_73.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "CZ"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "everything electrical"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "EEE <=1000 V AC / 1500 V DC; groups in Annex 1 (as WEEE)"
        }
       ]
      ],
      [
       [
        {
         "t": "all; household vs non-household split"
        }
       ]
      ],
      [
       [
        {
         "t": "producers via collective systems; separate collective system for solar panels (§ 57); operators of PV plants…"
        }
       ]
      ],
      [
       [
        {
         "t": "zakonyprolidi.cz",
         "href": "https://www.zakonyprolidi.cz/cs/2020-542"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "DE"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "everything electrical"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "same 6 categories as WEEE (§ 2); 6 collection groups at municipal sites (§ 14(1)): 1 heat exchangers, 2 screens, 3…"
        }
       ]
      ],
      [
       [
        {
         "t": "all; producers register with stiftung ear per brand and device type"
        }
       ]
      ],
      [
       [
        {
         "t": "producers (pick-up of containers from municipal collection points, guarantee for household EEE)"
        }
       ]
      ],
      [
       [
        {
         "t": "gesetze-im-internet.de",
         "href": "https://www.gesetze-im-internet.de/elektrog_2015/BJNR173910015.html"
        },
        {
         "t": " · "
        },
        {
         "t": "gesetze-im-internet.de",
         "href": "https://www.gesetze-im-internet.de/elektrog_2015/__17.html"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "DK"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "everything electrical"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "WEEE 6 categories (screens >100 cm2; large >50 cm; small/IT <=50 cm); open scope since Aug 15, 2018"
        }
       ]
      ],
      [
       [
        {
         "t": "all; household WEEE via municipal collection allocated to producers by Dansk Producentansvar (DPA)"
        }
       ]
      ],
      [
       [
        {
         "t": "producers (individually or via collective schemes), allocated household WEEE by market share"
        }
       ]
      ],
      [
       [
        {
         "t": "retsinformation.dk",
         "href": "https://www.retsinformation.dk/eli/lta/2025/942"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "EE"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "everything electrical"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "WEEE 6 categories (screens >100 cm2; large >50 cm; small/IT <=50 cm); open scope since Aug 15, 2018; retail 0:1 for…"
        }
       ]
      ],
      [
       [
        {
         "t": "all"
        }
       ]
      ],
      [
       [
        {
         "t": "producers via producer responsibility organisations, registered in the problem-product register"
        }
       ]
      ],
      [
       [
        {
         "t": "riigiteataja.ee",
         "href": "https://www.riigiteataja.ee/akt/113032019103"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "ES"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "everything electrical (incl. e-bikes)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "WEEE 2012/19/EU open scope, 6 categories (large > 50 cm; screens > 100 cm2), up to 1,000 V AC / 1,500 V DC"
        }
       ]
      ],
      [
       [
        {
         "t": "household and non-household EEE"
        }
       ]
      ],
      [
       [
        {
         "t": "producers via compliance schemes (PROs) or individual systems"
        }
       ]
      ],
      [
       [
        {
         "t": "boe.es",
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
         "t": "EU"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "everything electrical"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "EEE = equipment dependent on current/EM fields, rated <=1000 V AC / <=1500 V DC. Annex III categories: (1) temperature…"
        }
       ]
      ],
      [
       [
        {
         "t": "all: WEEE from private households (Art. 12) and from users other than households (Art. 13); dual-use EEE…"
        }
       ]
      ],
      [
       [
        {
         "t": "producers (individually or collectively); historical household WEEE (placed on market by Aug 13, 2005) shared…"
        }
       ]
      ],
      [
       [
        {
         "t": "eur-lex.europa.eu",
         "href": "https://eur-lex.europa.eu/eli/dir/2012/19/2024-04-08/eng"
        },
        {
         "t": " · "
        },
        {
         "t": "eur-lex.europa.eu",
         "href": "https://eur-lex.europa.eu/eli/dir/2024/884/oj/eng"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "FI"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "everything electrical"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "WEEE 6 categories (screens >100 cm2; large >50 cm; small/IT <=50 cm); open scope since Aug 15, 2018"
        }
       ]
      ],
      [
       [
        {
         "t": "all"
        }
       ]
      ],
      [
       [
        {
         "t": "producers via producer organisations"
        }
       ]
      ],
      [
       [
        {
         "t": "finlex.fi",
         "href": "https://www.finlex.fi/fi/lainsaadanto/saadoskokoelma/2026/188"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "FR"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "everything electrical"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "WEEE categories as the directive (Code de l'environnement R543-172 ff.)"
        }
       ]
      ],
      [
       [
        {
         "t": "all; household EEE via approved eco-organismes (ecosystem, Ecologic; Soren for PV)"
        }
       ]
      ],
      [
       [
        {
         "t": "producers via eco-organisme contributions (eco-modulated); visible fee (éco-participation) passed to buyers"
        }
       ]
      ],
      [
       [
        {
         "t": "legifrance.gouv.fr",
         "href": "https://www.legifrance.gouv.fr/codes/id/LEGITEXT000006074220/"
        },
        {
         "t": " · "
        },
        {
         "t": "ecologie.gouv.fr",
         "href": "https://www.ecologie.gouv.fr/politiques-publiques/indice-durabilite"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Georgia (GE)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "everything electrical"
        }
       ]
      ],
      [
       [
        {
         "t": "medical and IVD devices expected to be infective at end of life, active implantable medical devices, incandescent bulbs, military…"
        }
       ]
      ],
      [
       [
        {
         "t": "EEE up to 1,000 V AC / 1,500 V DC; 6 WEEE-2012 categories (large = any external dimension > 50 cm; screens > 100 cm2)"
        }
       ]
      ],
      [
       [
        {
         "t": "all EEE placed on the Georgian market (household and professional)"
        }
       ]
      ],
      [
       [
        {
         "t": "producers/importers via an authorised collective scheme (pre-contribution set by the scheme) or an…"
        }
       ]
      ],
      [
       [
        {
         "t": "matsne.gov.ge",
         "href": "https://matsne.gov.ge/ka/document/view/4877952"
        },
        {
         "t": " · "
        },
        {
         "t": "matsne.gov.ge",
         "href": "https://matsne.gov.ge/ka/document/view/4877952/4"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "GR"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "everything electrical"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "WEEE 6 categories (screens >100 cm2; large >50 cm; small/IT <=50 cm); open scope since Aug 15, 2018"
        }
       ]
      ],
      [
       [
        {
         "t": "all"
        }
       ]
      ],
      [
       [
        {
         "t": "producers via approved alternative management systems"
        }
       ]
      ],
      [
       [
        {
         "t": "eur-lex.europa.eu",
         "href": "https://eur-lex.europa.eu/legal-content/EN/NIM/?uri=CELEX:32024L0884"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "HR"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "everything electrical"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "WEEE 6 categories (screens >100 cm2; large >50 cm; small/IT <=50 cm); open scope since Aug 15, 2018; 0:1 for <=25 cm at…"
        }
       ]
      ],
      [
       [
        {
         "t": "all"
        }
       ]
      ],
      [
       [
        {
         "t": "producers pay a management fee (naknada gospodarenja) per kg to the state Environmental Protection and…"
        }
       ]
      ],
      [
       [
        {
         "t": "narodne-novine.nn.hr",
         "href": "https://narodne-novine.nn.hr/clanci/sluzbeni/full/2023_10_124_1717.html"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "HU"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "everything electrical"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "EPR fee lines E01-E06: heat exchangers; screens >100 cm2; lamps; large equipment >50 cm; PV panels >50 cm; small…"
        }
       ]
      ],
      [
       [
        {
         "t": "all producers placing EEE on the Hungarian market"
        }
       ]
      ],
      [
       [
        {
         "t": "producers pay a per-kg EPR fee to the state concessionaire MOHU MOL Hulladékgazdálkodási Zrt. (state…"
        }
       ]
      ],
      [
       [
        {
         "t": "njt.jog.gov.hu",
         "href": "https://njt.jog.gov.hu/jogszabaly/2023-80-20-22"
        },
        {
         "t": " · "
        },
        {
         "t": "njt.jog.gov.hu",
         "href": "https://njt.jog.gov.hu/jogszabaly/2023-8-20-8Y"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "IE"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "everything electrical (incl. e-bikes)"
        }
       ]
      ],
      [
       [
        {
         "t": "military/security equipment, parts of excluded equipment, filament bulbs, space equipment, large-scale stationary industrial tools,…"
        }
       ]
      ],
      [
       [
        {
         "t": "WEEE 2012/19/EU open scope, 6 categories (large > 50 cm; screens > 100 cm2), up to 1,000 V AC / 1,500 V DC"
        }
       ]
      ],
      [
       [
        {
         "t": "household and non-household EEE"
        }
       ]
      ],
      [
       [
        {
         "t": "producers via compliance schemes (PROs) or individual systems"
        }
       ]
      ],
      [
       [
        {
         "t": "irishstatutebook.ie",
         "href": "https://www.irishstatutebook.ie/eli/2014/si/149/made/en/print"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Iceland (IS)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "TVs, monitors, desktops, laptops, tablets, phones, printers, peripherals, AV players/boxes, game consoles, audio, small appliances, large appliances, fridges/AC, lamps, tools, toys, instruments, servers/network,…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "EEE up to 1,000 V AC / 1,500 V DC incl. components and accessories; 6 WEEE-2012 categories (large > 50 cm, screens >…"
        }
       ]
      ],
      [
       [
        {
         "t": "all EEE placed on the Icelandic market (EEA transposition of 2012/19/EU)"
        }
       ]
      ],
      [
       [
        {
         "t": "importers and domestic producers via the úrvinnslugjald (product charge by customs tariff number) to…"
        }
       ]
      ],
      [
       [
        {
         "t": "urvinnslusjodur.is",
         "href": "https://www.urvinnslusjodur.is/framleidendaabyrgd/voruflokkar/raftaeki"
        },
        {
         "t": " · "
        },
        {
         "t": "skatturinn.is",
         "href": "https://www.skatturinn.is/fagadilar/tollamal/hugbunadarhus/tilkynningar-til-hugbunadarhusa/breytingar-a-tollskra-adflutningsgjoldum-og-fleira-sem-tekur-gildi-1.-januar-2026"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "IT"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "everything electrical (incl. e-bikes)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "WEEE 2012/19/EU open scope, 6 categories (large > 50 cm; screens > 100 cm2), up to 1,000 V AC / 1,500 V DC"
        }
       ]
      ],
      [
       [
        {
         "t": "household and non-household EEE"
        }
       ]
      ],
      [
       [
        {
         "t": "producers via compliance schemes (PROs) or individual systems"
        }
       ]
      ],
      [
       [
        {
         "t": "normattiva.it",
         "href": "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2014-03-14;49"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "LT"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "everything electrical (incl. e-bikes)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "WEEE 2012/19/EU open scope, 6 categories (large > 50 cm; screens > 100 cm2), up to 1,000 V AC / 1,500 V DC"
        }
       ]
      ],
      [
       [
        {
         "t": "household and non-household EEE"
        }
       ]
      ],
      [
       [
        {
         "t": "producers via compliance schemes (PROs) or individual systems"
        }
       ]
      ],
      [
       [
        {
         "t": "e-seimas.lrs.lt",
         "href": "https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/TAIS.241701/asr"
        },
        {
         "t": " · "
        },
        {
         "t": "e-seimas.lrs.lt",
         "href": "https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/TAIS.2493/asr"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "LU"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "everything electrical (incl. e-bikes)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "WEEE 2012/19/EU open scope, 6 categories (large > 50 cm; screens > 100 cm2), up to 1,000 V AC / 1,500 V DC"
        }
       ]
      ],
      [
       [
        {
         "t": "household and non-household EEE"
        }
       ]
      ],
      [
       [
        {
         "t": "producers via compliance schemes (PROs) or individual systems"
        }
       ]
      ],
      [
       [
        {
         "t": "guichet.public.lu",
         "href": "https://guichet.public.lu/fr/entreprises/urbanisme-environnement/dechets-subst-dangereuses/recyclage-valorisation-dechets/dechets-electriques.html"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "LV"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "everything electrical (incl. e-bikes)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "WEEE 2012/19/EU open scope, 6 categories (large > 50 cm; screens > 100 cm2), up to 1,000 V AC / 1,500 V DC"
        }
       ]
      ],
      [
       [
        {
         "t": "household and non-household EEE"
        }
       ]
      ],
      [
       [
        {
         "t": "producers via compliance schemes (PROs) or individual systems"
        }
       ]
      ],
      [
       [
        {
         "t": "likumi.lv",
         "href": "https://likumi.lv/"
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
         "t": "Moldova (MD)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "categories"
        }
       ]
      ],
      [
       [
        {
         "t": "TVs, monitors, desktops, laptops, tablets, phones, printers, peripherals, AV players/boxes, game consoles, audio, small appliances, large appliances, fridges/AC, lamps, solar PV, tools, toys, medical, instruments,…"
        }
       ]
      ],
      [
       [
        {
         "t": "large stationary industrial tools, implanted and infected medical devices"
        }
       ]
      ],
      [
       [
        {
         "t": "10 categories of WEEE 2002/96 style (Annex 1A) with an indicative HS-coded product list (Annex 1B); retail 0:1 for…"
        }
       ]
      ],
      [
       [
        {
         "t": "all EEE placed on the market listed in Annex 1B"
        }
       ]
      ],
      [
       [
        {
         "t": "producers/importers, individually (financial guarantee) or via collective systems"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/mol178565.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Montenegro (ME)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "TVs, monitors, desktops, laptops, tablets, phones, printers, peripherals, AV players/boxes, game consoles, audio, small appliances, large appliances, fridges/AC, lamps, tools, toys, instruments, servers/network,…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "categories, exclusions and product lists delegated to Ministry rulebook (not read); law defines WEEE as EEE incl.…"
        }
       ]
      ],
      [
       [
        {
         "t": "producers placing EEE on the Montenegrin market, incl. foreign producers via authorised representative"
        }
       ]
      ],
      [
       [
        {
         "t": "producers (EPR programme; organised take-back, collection and treatment systems, individual or collective)"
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
         "t": "North Macedonia (MK)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "everything electrical (incl. e-bikes)"
        }
       ]
      ],
      [
       [
        {
         "t": "military, filament bulbs, space equipment, large-scale stationary industrial tools, large-scale fixed installations, vehicles except…"
        }
       ]
      ],
      [
       [
        {
         "t": "EEE up to 1,000 V AC / 1,500 V DC; 6 WEEE-2012 categories (large > 50 cm, screens > 100 cm2); retail 0:1 for items up…"
        }
       ]
      ],
      [
       [
        {
         "t": "all EEE placed on the market, including used EEE and producer-as-end-user imports"
        }
       ]
      ],
      [
       [
        {
         "t": "producers via individual or collective handlers (EPR), plus a statutory per-kg fee paid to the environment…"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/mac209472.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "MT"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "everything electrical (incl. e-bikes)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "WEEE 2012/19/EU open scope, 6 categories (large > 50 cm; screens > 100 cm2), up to 1,000 V AC / 1,500 V DC"
        }
       ]
      ],
      [
       [
        {
         "t": "household and non-household EEE"
        }
       ]
      ],
      [
       [
        {
         "t": "producers via compliance schemes (PROs) or individual systems"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.mt",
         "href": "https://legislation.mt/eli/ln/2026/163/eng"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "NL"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "everything electrical (incl. e-bikes)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "WEEE 2012/19/EU open scope, 6 categories (large > 50 cm; screens > 100 cm2), up to 1,000 V AC / 1,500 V DC"
        }
       ]
      ],
      [
       [
        {
         "t": "household and non-household EEE"
        }
       ]
      ],
      [
       [
        {
         "t": "producers via Stichting OPEN (AVV-binding waste management contribution)"
        }
       ]
      ],
      [
       [
        {
         "t": "zoek.officielebekendmakingen.nl",
         "href": "https://zoek.officielebekendmakingen.nl/stcrt-2026-23305.html"
        },
        {
         "t": " · "
        },
        {
         "t": "zoek.officielebekendmakingen.nl",
         "href": "https://zoek.officielebekendmakingen.nl/stb-2026-339.html"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "NO"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "everything electrical"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "8 product groups (§1-1a): 1 heating/cooling, 2 screens > 100 cm2, 3 light sources, 4 other large, 5 other small, 6…"
        }
       ]
      ],
      [
       [
        {
         "t": "household and business EE waste (business WEEE taken back when equivalent new EEE is bought)"
        }
       ]
      ],
      [
       [
        {
         "t": "producers via membership of an approved collective or individual return company (returselskap)"
        }
       ]
      ],
      [
       [
        {
         "t": "lovdata.no",
         "href": "https://lovdata.no/dokument/SF/forskrift/2004-06-01-930/KAPITTEL_1"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "PL"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "everything electrical (incl. e-bikes)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "WEEE 2012/19/EU open scope, 6 categories (large > 50 cm; screens > 100 cm2), up to 1,000 V AC / 1,500 V DC"
        }
       ]
      ],
      [
       [
        {
         "t": "household and non-household EEE"
        }
       ]
      ],
      [
       [
        {
         "t": "producers via compliance schemes (PROs) or individual systems"
        }
       ]
      ],
      [
       [
        {
         "t": "api.sejm.gov.pl",
         "href": "https://api.sejm.gov.pl/eli/acts/DU/2005/1495/text.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "PT"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "everything electrical (incl. e-bikes)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "WEEE 2012/19/EU open scope, 6 categories (large > 50 cm; screens > 100 cm2), up to 1,000 V AC / 1,500 V DC"
        }
       ]
      ],
      [
       [
        {
         "t": "household and non-household EEE"
        }
       ]
      ],
      [
       [
        {
         "t": "producers via compliance schemes (PROs) or individual systems"
        }
       ]
      ],
      [
       [
        {
         "t": "apambiente.pt",
         "href": "https://apambiente.pt/sites/default/files/_Residuos/FluxosEspecificosResiduos/REEE/Manual%20de%20apoio%20ao%20cumprimento%20do%20Unilex_09072021.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "RO"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "everything electrical (incl. e-bikes)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "WEEE 2012/19/EU open scope, 6 categories (large > 50 cm; screens > 100 cm2), up to 1,000 V AC / 1,500 V DC"
        }
       ]
      ],
      [
       [
        {
         "t": "household and non-household EEE"
        }
       ]
      ],
      [
       [
        {
         "t": "producers via compliance schemes (PROs) or individual systems"
        }
       ]
      ],
      [
       [
        {
         "t": "eur-lex.europa.eu",
         "href": "https://eur-lex.europa.eu/legal-content/EN/NIM/?uri=CELEX:32012L0019"
        },
        {
         "t": " · "
        },
        {
         "t": "ecotic.ro",
         "href": "https://www.ecotic.ro/wp-content/uploads/2026/06/OUG-196.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Serbia (RS)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "categories"
        }
       ]
      ],
      [
       [
        {
         "t": "TVs, monitors, desktops, laptops, phones, printers, peripherals, AV players/boxes, audio, small appliances, large appliances, fridges/AC, lamps, tools, toys, instruments, vending, servers/network, medical"
        }
       ]
      ],
      [
       [
        {
         "t": "large fixed industrial machines and tools, products imported for processing/re-export or incorporation into a reported product,…"
        }
       ]
      ],
      [
       [
        {
         "t": "EEE up to 1,000 V AC / 1,500 V DC, classes 1-10 (old WEEE 2002/96 structure: large household appliances through…"
        }
       ]
      ],
      [
       [
        {
         "t": "producers and importers placing EEE on the Serbian market, and those using it as end consumers"
        }
       ]
      ],
      [
       [
        {
         "t": "producers and importers through a statutory fee to the budget (not a PRO model)"
        }
       ]
      ],
      [
       [
        {
         "t": "paragraf.rs",
         "href": "https://www.paragraf.rs/propisi/zakon-o-naknadama-za-koriscenje-javnih-dobara.html"
        },
        {
         "t": " · "
        },
        {
         "t": "paragraf.rs",
         "href": "https://www.paragraf.rs/propisi/zakon_o_upravljanju_otpadom.html"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "RU"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "TVs, monitors, desktops, laptops, tablets, phones, printers, AV players/boxes, audio, small appliances, large appliances, fridges/AC, lamps, tools, servers/network, vending"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "goods listed by OKPD2/TN VED code in Group 10 'Equipment and hand tools with powered drive' (computers, laptops,…"
        }
       ]
      ],
      [
       [
        {
         "t": "producers and importers of listed goods (Federal Law 89-FZ Art. 24.2)"
        }
       ]
      ],
      [
       [
        {
         "t": "producers/importers: self-recycling to the utilisation norm, or the environmental fee (ekosbor) per tonne x…"
        }
       ]
      ],
      [
       [
        {
         "t": "alta.ru",
         "href": "https://www.alta.ru/tamdoc/23ps2414/"
        },
        {
         "t": " · "
        },
        {
         "t": "alta.ru",
         "href": "https://www.alta.ru/tamdoc/24ps1041/"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "SE"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "everything electrical (incl. e-bikes)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "WEEE 2012/19/EU open scope, 6 categories (large > 50 cm; screens > 100 cm2), up to 1,000 V AC / 1,500 V DC"
        }
       ]
      ],
      [
       [
        {
         "t": "consumer and professional EEE (PRO membership mandatory for consumer EEE)"
        }
       ]
      ],
      [
       [
        {
         "t": "producers via compliance schemes (PROs) or individual systems"
        }
       ]
      ],
      [
       [
        {
         "t": "riksdagen.se",
         "href": "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/forordning-20221276-om-producentansvar-for_sfs-2022-1276/"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "SI"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "everything electrical (incl. e-bikes)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "WEEE 2012/19/EU open scope, 6 categories (large > 50 cm; screens > 100 cm2), up to 1,000 V AC / 1,500 V DC"
        }
       ]
      ],
      [
       [
        {
         "t": "household and non-household EEE"
        }
       ]
      ],
      [
       [
        {
         "t": "producers via compliance schemes (PROs) or individual systems"
        }
       ]
      ],
      [
       [
        {
         "t": "uradni-list.si",
         "href": "https://www.uradni-list.si/glasilo-uradni-list-rs/vsebina/2025-01-3096/sklep-o-dolocitvi-delezev-izpolnjevanja-obveznosti-za-katere-morajo-proizvajalci-elektricne-in-elektronske-opreme-za-leto-2025-zagotoviti-zbiranje-in-obdelavo-odpadne-elektricne-in-elektronske-opreme"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "SK"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "everything electrical (incl. e-bikes)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "WEEE 2012/19/EU open scope, 6 categories (large > 50 cm; screens > 100 cm2), up to 1,000 V AC / 1,500 V DC"
        }
       ]
      ],
      [
       [
        {
         "t": "household and non-household EEE"
        }
       ]
      ],
      [
       [
        {
         "t": "producers via compliance schemes (PROs) or individual systems"
        }
       ]
      ],
      [
       [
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
         "t": "TR"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "everything electrical"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "open scope over 6 EK-2/A categories from Jan 1, 2024 (closed 10-category EK-1/A scope until then); 0:1 purple bins for…"
        }
       ]
      ],
      [
       [
        {
         "t": "all EEE placed on the market, household and non-household; foreign distance sellers are producers and need…"
        }
       ]
      ],
      [
       [
        {
         "t": "producers: household WEEE financed via the recycling participation fee (GEKAP) under Environment Law 2872 or…"
        }
       ]
      ],
      [
       [
        {
         "t": "resmigazete.gov.tr",
         "href": "https://www.resmigazete.gov.tr/eskiler/2022/12/20221226-1.htm"
        },
        {
         "t": " · "
        },
        {
         "t": "webdosya.csb.gov.tr",
         "href": "https://webdosya.csb.gov.tr/v2/cygm/2025/12/TBL-33123gekap-20261-2-20251230105416.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "UK"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "everything electrical (incl. e-bikes)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "15 reporting categories (Schedule 3): 1-10 old WEEE categories, 11 display equipment, 12 appliances containing…"
        }
       ]
      ],
      [
       [
        {
         "t": "household and non-household EEE; WEEE financial obligation by market share per category; online marketplaces…"
        }
       ]
      ],
      [
       [
        {
         "t": "producers via approved Producer Compliance Schemes, apportioned by market share in each category; OMP…"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.gov.uk",
         "href": "https://www.legislation.gov.uk/uksi/2013/3113/contents"
        },
        {
         "t": " · "
        },
        {
         "t": "legislation.gov.uk",
         "href": "https://www.legislation.gov.uk/uksi/2025/910/made"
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
     "t": "No rule found: Albania, Ukraine."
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
     "t": "Taiwan's fees rise each year from 2027 to 2029 under the Ministry of Environment's announcement of Aug 5, 2026. Vietnam moved producer recycling duties to Decree 110/2026; the earlier Decree 08/2022 chapter now covers only obligation years up to 2025. India's EPR certificate prices sit in a band of 30–100% of environmental compensation, with floors of Rs 22/kg for consumer electronics and Rs 34/kg for IT equipment."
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
         "t": "Verdict"
        }
       ]
      ],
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
         "t": "In scope"
        }
       ]
      ],
      [
       [
        {
         "t": "Out (named)"
        }
       ]
      ],
      [
       [
        {
         "t": "Thresholds"
        }
       ]
      ],
      [
       [
        {
         "t": "Whose waste"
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
         "t": "Bangladesh (BD)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "categories"
        }
       ]
      ],
      [
       [
        {
         "t": "large appliances, fridges/AC, small appliances, instruments, medical, vending, desktops, laptops, phones, printers, servers/network"
        }
       ]
      ],
      [
       [
        {
         "t": "e-bikes/scooters, solar PV, toys"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "all generators; duties on producers, importers, distributors, consumers, collectors, repairers and recyclers"
        }
       ]
      ],
      [
       [
        {
         "t": "producers, importers and distributors (collection duty); no fee schedule found"
        }
       ]
      ],
      [
       [
        {
         "t": "ti-bangladesh.org",
         "href": "https://ti-bangladesh.org/upload/files/policy-brief/2026/Policy-Brief-on-e-Waste-Management-152-En.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "China (CN)"
        }
       ]
      ],
      [
       [
        {
         "t": "partial"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "TVs, fridges/AC, large appliances, desktops, laptops, tablets, monitors, phones, printers"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "WEEE Treatment Catalogue (2014 edition), 14 items: fridges/freezers <=800 L; room ACs <=14,000 W cooling; range hoods;…"
        }
       ]
      ],
      [
       [
        {
         "t": "licensed WEEE treatment enterprises (subsidised); producers no longer pay a levy"
        }
       ]
      ],
      [
       [
        {
         "t": "central government special fund ('以奖代补', 2024-2027); producer/importer fund levy stopped Jan 1, 2024"
        }
       ]
      ],
      [
       [
        {
         "t": "gov.cn",
         "href": "https://www.gov.cn/gongbao/2024/issue_11686/202411/content_6985152.html"
        },
        {
         "t": " · "
        },
        {
         "t": "gov.cn",
         "href": "https://www.gov.cn/gongbao/content/2016/content_5065677.htm"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Indonesia (ID)"
        }
       ]
      ],
      [
       [
        {
         "t": "partial"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "AV players/boxes, phones, desktops, laptops, audio, printers, small appliances, large appliances, fridges/AC, TVs, lamps"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Any unused electronic or electrical goods powered by battery or mains; the elucidation's examples are dry batteries,…"
        }
       ]
      ],
      [
       [
        {
         "t": "producers of products generating waste containing B3 (incl. household e-waste), in principle"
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
         "t": "peraturan.bpk.go.id",
         "href": "https://peraturan.bpk.go.id/Download/130167/PP%20Nomor%2027%20Tahun%202020.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "India (IN)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "categories"
        }
       ]
      ],
      [
       [
        {
         "t": "servers/network, desktops, laptops, tablets, phones, printers, peripherals, TVs, monitors, fridges/AC, large appliances, small appliances, lamps, audio, AV players/boxes, solar PV, tools, toys, game consoles, medical,…"
        }
       ]
      ],
      [
       [
        {
         "t": "vapes, e-bikes/scooters"
        }
       ]
      ],
      [
       [
        {
         "t": "106 items in 7 categories (ITEW 27, CEEW 19, LSEEW 34, EETW 8, TLSEW 6, MDW 10, LIW 2); ACs exclude centralised…"
        }
       ]
      ],
      [
       [
        {
         "t": "all: manufacturers, producers (incl. importers and e-commerce sellers), refurbishers, dismantlers and…"
        }
       ]
      ],
      [
       [
        {
         "t": "producers, by buying EPR certificates from registered recyclers on the CPCB portal against targets (Schedule…"
        }
       ]
      ],
      [
       [
        {
         "t": "andamannicobar.gov.in",
         "href": "https://andamannicobar.gov.in/admin-pannel/pressupload/1780374771_The%20E-Waste%28Management%29%20Rules-2022.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "eprewaste.cpcb.gov.in",
         "href": "https://eprewaste.cpcb.gov.in/assets/PDF/EC-Guidelines-under-E-Waste-Management-Rules-2022-25.08.25.pdf.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Japan (JP)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "TVs, fridges/AC, large appliances, desktops, laptops, monitors, phones, printers, peripherals, AV players/boxes, audio, tablets, small appliances, tools, instruments, medical, lamps, toys, game consoles"
        }
       ]
      ],
      [
       [
        {
         "t": "solar PV, servers/network"
        }
       ]
      ],
      [
       [
        {
         "t": "HARA: TVs = CRT, plus LCD/OLED/plasma that are not battery-powered and not built into buildings. EUA designated…"
        }
       ]
      ],
      [
       [
        {
         "t": "HARA and Small Appliance Act: household/consumer discards (consumer-type products). EUA: designated…"
        }
       ]
      ],
      [
       [
        {
         "t": "HARA: consumer pays a manufacturer-set recycling fee at disposal (e.g. Panasonic large flat-panel TV JPY…"
        }
       ]
      ],
      [
       [
        {
         "t": "laws.e-gov.go.jp",
         "href": "https://laws.e-gov.go.jp/law/410CO0000000378"
        },
        {
         "t": " · "
        },
        {
         "t": "laws.e-gov.go.jp",
         "href": "https://laws.e-gov.go.jp/law/403CO0000000327"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Cambodia (KH)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "fridges/AC, large appliances, printers, desktops, laptops, tablets, phones, TVs, AV players/boxes, solar PV, lamps"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Listed by HS code (Annex 1): 8415 air conditioners; 8418 fridges/freezers (household); 8443.39.40 ink-jet printers and…"
        }
       ]
      ],
      [
       [
        {
         "t": "producers, importers and exclusive suppliers (PIES) of listed EEE"
        }
       ]
      ],
      [
       [
        {
         "t": "PIES: own MoE-permitted take-back system or contract with licensed e-waste collectors/treatment"
        }
       ]
      ],
      [
       [
        {
         "t": "data.opendevelopmentcambodia.net",
         "href": "https://data.opendevelopmentcambodia.net/km/dataset/8718dd32-14bb-4ec3-80eb-19e473ab6e62/resource/7970f73d-3c0d-42dd-a010-e72def1303e9/download/prakas_no.-2196__18.03.2025.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "South Korea (KR)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "TVs, monitors, desktops, laptops, tablets, phones, printers, peripherals, AV players/boxes, game consoles, audio, small appliances, large appliances, fridges/AC, tools, toys, instruments, servers/network, wearables,…"
        }
       ]
      ],
      [
       [
        {
         "t": "lamps, medical"
        }
       ]
      ],
      [
       [
        {
         "t": "EEE designed for <=1,500 V DC or <=1,000 V AC. Obliged producers: prior-year EEE sales >= KRW 1 bn or imports >= KRW…"
        }
       ]
      ],
      [
       [
        {
         "t": "all producers/importers above thresholds; all EEE regardless of user"
        }
       ]
      ],
      [
       [
        {
         "t": "obliged producers via mutual-aid association (공제조합) contributions or own recycling; shortfall triggers a…"
        }
       ]
      ],
      [
       [
        {
         "t": "law.go.kr",
         "href": "https://www.law.go.kr/LSW/lsInfoP.do?lsNm=전기ㆍ전자제품및자동차의자원순환에관한법률시행령"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Kazakhstan (KZ)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "lamps, large appliances, fridges/AC, TVs, monitors, printers, desktops, laptops, small appliances, tools, phones, audio, AV players/boxes, game consoles, medical, wearables"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "listed by HS (TN VED) code; dryers of all capacities (13.5 <=10 kg, 13.6 other); UV and IR lamps ARE listed…"
        }
       ]
      ],
      [
       [
        {
         "t": "all products placed on the market (producers and importers)"
        }
       ]
      ],
      [
       [
        {
         "t": "producers and importers: either pay the EPR fee to the state EPR operator (Zhasyl Damu JSC) or organise…"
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
         "t": "Sri Lanka (LK)"
        }
       ]
      ],
      [
       [
        {
         "t": "partial"
        }
       ]
      ],
      [
       [
        {
         "t": "none"
        }
       ]
      ],
      [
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
         "t": "not yet set: EPR enabling power only"
        }
       ]
      ],
      [
       [
        {
         "t": "parliament.lk",
         "href": "https://www.parliament.lk/uploads/acts/gbills/english/6425.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Malaysia (MY)"
        }
       ]
      ],
      [
       [
        {
         "t": "partial"
        }
       ]
      ],
      [
       [
        {
         "t": "none"
        }
       ]
      ],
      [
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
         "t": "Draft household E&E regulations would control 6 items: TVs, fridges, air conditioners, washing machines, personal…"
        }
       ]
      ],
      [
       [
        {
         "t": "today: industrial generators of e-waste (scheduled waste SW110) only"
        }
       ]
      ],
      [
       [
        {
         "t": "waste generators (industrial); household collection via voluntary DOE-registered collection centres"
        }
       ]
      ],
      [
       [
        {
         "t": "doe.gov.my",
         "href": "https://www.doe.gov.my/wp-content/uploads/2021/08/Environmental_Quality_Scheduled_Wastes_Regulations_2005_-_P.U.A_294-2005.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "ewaste.doe.gov.my",
         "href": "https://ewaste.doe.gov.my/faq/"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Philippines (PH)"
        }
       ]
      ],
      [
       [
        {
         "t": "partial"
        }
       ]
      ],
      [
       [
        {
         "t": "none"
        }
       ]
      ],
      [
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
         "t": "generators, transporters and TSD facilities handling WEEE as hazardous waste"
        }
       ]
      ],
      [
       [
        {
         "t": "waste generators"
        }
       ]
      ],
      [
       [
        {
         "t": "emb.gov.ph",
         "href": "https://www.emb.gov.ph/wp-content/uploads/2018/06/dao-2013-22.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Singapore (SG)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "phones, desktops, laptops, tablets, monitors, printers, AV players/boxes, servers/network, large appliances, fridges/AC, TVs, lamps, solar PV, e-bikes/scooters"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Consumer printers <=20 kg (heavier = non-consumer); network hubs <=8 ports consumer; non-consumer lamps = single-phase…"
        }
       ]
      ],
      [
       [
        {
         "t": "Consumer products: producers above threshold must join and fund the licensed PRS. Non-consumer products…"
        }
       ]
      ],
      [
       [
        {
         "t": "producers of consumer products via the single licensed PRS (ALBA E-Waste Smart Recycling Pte Ltd);…"
        }
       ]
      ],
      [
       [
        {
         "t": "nea.gov.sg",
         "href": "https://www.nea.gov.sg/service-and-information/waste-management/waste-minimisation-recycling/epr-system"
        },
        {
         "t": " · "
        },
        {
         "t": "nea.gov.sg",
         "href": "https://www.nea.gov.sg/media/news/news/index/new-nationwide-e-waste-management-system-kicks-in-on-1-july-2021"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Taiwan (TW)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "TVs, fridges/AC, large appliances, small appliances, laptops, tablets, monitors, desktops, printers, peripherals, lamps"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Electrical/electronic items: TVs (LCD / non-LCD, over or up to 27 in.), fridges (over or up to 250 L), washing…"
        }
       ]
      ],
      [
       [
        {
         "t": "manufacturers and importers of the announced items pay; collection from all sources via the four-in-one…"
        }
       ]
      ],
      [
       [
        {
         "t": "manufacturers/importers pay per-unit recycling, clearance and treatment fees into the Resource Recycling…"
        }
       ]
      ],
      [
       [
        {
         "t": "rootlaw.com.tw",
         "href": "https://www.rootlaw.com.tw/Attach/L-Doc/A040300061024100-1150805-1000-001.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Vietnam (VN)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "fridges/AC, small appliances, large appliances, audio, TVs, monitors, tablets, laptops, phones, desktops, printers, lamps, solar PV"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Group Đ excludes components and component assemblies ('không bao gồm linh kiện, cụm linh kiện'). Recycling rates:…"
        }
       ]
      ],
      [
       [
        {
         "t": "all producers and importers placing listed products on the VN market (the 30 bn VND/yr turnover exemption in…"
        }
       ]
      ],
      [
       [
        {
         "t": "producers/importers: self-organise recycling, contract recyclers, authorise a PRO, or pay F = R x V x Fs…"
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
     "t": "No rule found: Nepal, Pakistan, Thailand."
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
     "t": "The UAE and Saudi entries are hazardous-substance rules plus a pilot (UAE) or a general producer clause (Saudi); neither runs a take-back scheme for electronics yet. Bahrain licenses e-waste handlers and requires collection bins where electronics are sold, but sets no producer fee or target."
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
         "t": "Verdict"
        }
       ]
      ],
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
         "t": "In scope"
        }
       ]
      ],
      [
       [
        {
         "t": "Out (named)"
        }
       ]
      ],
      [
       [
        {
         "t": "Thresholds"
        }
       ]
      ],
      [
       [
        {
         "t": "Whose waste"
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
         "t": "United Arab Emirates (AE)"
        }
       ]
      ],
      [
       [
        {
         "t": "partial"
        }
       ]
      ],
      [
       [
        {
         "t": "none"
        }
       ]
      ],
      [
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
         "t": "RoHS: all EEE placed on the market; Abu Dhabi circular: WEEE generators"
        }
       ]
      ],
      [
       [
        {
         "t": "no operative EPR; July 2025 MOCCAE-Tadweer EPR pilot (Abu Dhabi and Dubai) had producers paying a…"
        }
       ]
      ],
      [
       [
        {
         "t": "uaelegislation.gov.ae",
         "href": "https://uaelegislation.gov.ae/en/legislations/3201"
        },
        {
         "t": " · "
        },
        {
         "t": "ead.gov.ae",
         "href": "https://www.ead.gov.ae/-/media/Project/EAD/EAD/Documents/Waste-managements/3-Circulars/Recycling-of-Waste-Electronics-and-Electrical-Equipment-WEEE-in-the-Emirate-of-Abu-Dhabi.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Bahrain (BH)"
        }
       ]
      ],
      [
       [
        {
         "t": "partial"
        }
       ]
      ],
      [
       [
        {
         "t": "none"
        }
       ]
      ],
      [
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
         "t": "all e-waste producers (generators), transporters and treatment units"
        }
       ]
      ],
      [
       [
        {
         "t": "no EPR financing; generators arrange licensed disposal"
        }
       ]
      ],
      [
       [
        {
         "t": "sce.gov.bh",
         "href": "https://www.sce.gov.bh"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Israel (IL)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "everything electrical"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "EEE up to 1,000 V AC / 1,500 V DC; First Schedule cat. 2 screens = display over 100 cm2; cat. 4 large = at least one…"
        }
       ]
      ],
      [
       [
        {
         "t": "all: household and non-household EEE (separate contracting duty for non-household waste holders, s.34)"
        }
       ]
      ],
      [
       [
        {
         "t": "producers and importers, through a recognised compliance body (PRO), costs shared on equal terms (s.8)"
        }
       ]
      ],
      [
       [
        {
         "t": "fs.knesset.gov.il",
         "href": "https://fs.knesset.gov.il//18/law/18_lsr_301464.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Jordan (JO)"
        }
       ]
      ],
      [
       [
        {
         "t": "partial"
        }
       ]
      ],
      [
       [
        {
         "t": "categories"
        }
       ]
      ],
      [
       [
        {
         "t": "large appliances, small appliances, desktops, laptops, phones"
        }
       ]
      ],
      [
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
         "t": "unknown"
        }
       ]
      ],
      [
       [
        {
         "t": "no EPR financing found; producers have reporting duties"
        }
       ]
      ],
      [
       [
        {
         "t": "adherent.com",
         "href": "https://www.adherent.com/?p=5277"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Saudi Arabia (SA)"
        }
       ]
      ],
      [
       [
        {
         "t": "partial"
        }
       ]
      ],
      [
       [
        {
         "t": "none"
        }
       ]
      ],
      [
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
         "t": "RoHS: all EEE placed on the Saudi market"
        }
       ]
      ],
      [
       [
        {
         "t": "no EEE-specific EPR found; Waste Management Law art.14 puts general EPR on every producer and importer,…"
        }
       ]
      ],
      [
       [
        {
         "t": "uqn.gov.sa",
         "href": "https://www.uqn.gov.sa/details?p=18289"
        },
        {
         "t": " · "
        },
        {
         "t": "saso.gov.sa",
         "href": "https://saso.gov.sa/en/Laws-And-Regulations/guidelines/Documents/Guide-TR-limiting-hazardous-substances.pdf"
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
     "t": "No rule found: Kuwait, Oman, Qatar."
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
     "t": "The Bahamas charges an environmental levy at import on electronics (US$5 for phones, computers and TVs; US$15 for fridges and washers). Honduras makes producers take back mercury lamps and devices. Ecuador's product annex couldn't be read, so only phones are confirmed in scope."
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
         "t": "Verdict"
        }
       ]
      ],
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
         "t": "In scope"
        }
       ]
      ],
      [
       [
        {
         "t": "Out (named)"
        }
       ]
      ],
      [
       [
        {
         "t": "Thresholds"
        }
       ]
      ],
      [
       [
        {
         "t": "Whose waste"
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
         "t": "Argentina (AR)"
        }
       ]
      ],
      [
       [
        {
         "t": "partial"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "large appliances, fridges/AC, small appliances, desktops, laptops, monitors, printers, peripherals, phones, servers/network, TVs, AV players/boxes, audio, lamps, tools, toys, medical, instruments, vending"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "EEE rated up to 1,000 V AC / 1,500 V DC; large fixed industrial tools, implanted/infected medical products, filament…"
        }
       ]
      ],
      [
       [
        {
         "t": "all RAEE produced, sold or used in Buenos Aires province (household and commercial)"
        }
       ]
      ],
      [
       [
        {
         "t": "not operative: the producer financing chapter (annual 'Tasa Especial' and historical-waste market-share…"
        }
       ]
      ],
      [
       [
        {
         "t": "normas.gba.gob.ar",
         "href": "https://normas.gba.gob.ar/ar-b/ley/2011/14321/11491"
        },
        {
         "t": " · "
        },
        {
         "t": "ambiente.gba.gob.ar",
         "href": "https://www.ambiente.gba.gob.ar/sites/default/files/LEY%2014321.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Bolivia (BO)"
        }
       ]
      ],
      [
       [
        {
         "t": "partial"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "TVs, monitors, desktops, laptops, tablets, phones, printers, peripherals, AV players/boxes, game consoles, audio, small appliances, large appliances, fridges/AC, lamps, tools, toys, instruments, servers/network"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "none in the decree; RAEE generated by the electricity sector's own activities (Ley 1604) excluded"
        }
       ]
      ],
      [
       [
        {
         "t": "producers and distributors (importers, assemblers) of EEE"
        }
       ]
      ],
      [
       [
        {
         "t": "producers/distributors under approved compliance programmes (not yet operating for RAEE)"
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
         "t": "Brazil (BR)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "TVs, monitors, desktops, laptops, tablets, phones, printers, peripherals, AV players/boxes, game consoles, audio, small appliances, large appliances, fridges/AC, tools, servers/network, wearables, cables/chargers,…"
        }
       ]
      ],
      [
       [
        {
         "t": "medical, lamps"
        }
       ]
      ],
      [
       [
        {
         "t": "household products with rated voltage up to 240 V"
        }
       ]
      ],
      [
       [
        {
         "t": "households only (personal, residential or family use by individuals); corporate, industrial and commercial…"
        }
       ]
      ],
      [
       [
        {
         "t": "manufacturers and importers, by domestic market share, through entidades gestoras (e.g. ABREE, Green…"
        }
       ]
      ],
      [
       [
        {
         "t": "planalto.gov.br",
         "href": "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/decreto/D10240.htm"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Bahamas (BS)"
        }
       ]
      ],
      [
       [
        {
         "t": "partial"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "phones, desktops, laptops, peripherals, monitors, TVs, AV players/boxes, printers, fridges/AC, large appliances, small appliances"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "per-unit rates by tariff subheading; batteries over 12V/135Ah carry a higher rate"
        }
       ]
      ],
      [
       [
        {
         "t": "all imports (levy at the border, payable by the importer)"
        }
       ]
      ],
      [
       [
        {
         "t": "importer, via a customs environmental levy (not a producer scheme)"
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
         "t": "Chile (CL)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "everything electrical"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "EEE up to 1,000 V AC / 1,500 V DC; PV panels < 0.25 m2 count as 'other EEE'; excluded large fixed industrial tools (>…"
        }
       ]
      ],
      [
       [
        {
         "t": "all EEE placed on the market, including imports for own professional use; microenterprises exempt from targets"
        }
       ]
      ],
      [
       [
        {
         "t": "producers through individual or collective management systems (GRANSIC = 20+ unrelated producers), with…"
        }
       ]
      ],
      [
       [
        {
         "t": "diariooficial.interior.gob.cl",
         "href": "https://www.diariooficial.interior.gob.cl/publicaciones/2026/05/07/44443/01/2805526.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Colombia (CO)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "categories"
        }
       ]
      ],
      [
       [
        {
         "t": "large appliances, small appliances, fridges/AC, TVs, audio, AV players/boxes, tools, desktops, laptops, tablets, monitors, phones, printers, peripherals, servers/network, instruments, medical, lamps, cables/chargers,…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Anexo 1 maps each item to HS/CPC codes, marks it mass-consumption (C) or industrial/professional (I), and sets a…"
        }
       ]
      ],
      [
       [
        {
         "t": "all: mass-consumption EEE under ANLA-approved systems; industrial/professional EEE under producer systems…"
        }
       ]
      ],
      [
       [
        {
         "t": "producers (manufacturers/importers) through individual or collective RAEE collection and management systems"
        }
       ]
      ],
      [
       [
        {
         "t": "cancilleria.gov.co",
         "href": "https://cancilleria.gov.co/normograma/compilacion/docs/resolucion_minambienteds_0851_2022.htm"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Costa Rica (CR)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "monitors, desktops, laptops, peripherals, cables/chargers, phones, printers, servers/network, large appliances, fridges/AC, lamps"
        }
       ]
      ],
      [
       [
        {
         "t": "small appliances, solar PV, vapes, tools, toys, medical, e-bikes/scooters"
        }
       ]
      ],
      [
       [
        {
         "t": "none; lighting limited to fluorescent tubes and compact fluorescent bulbs (38272-S Anexo I item 10)"
        }
       ]
      ],
      [
       [
        {
         "t": "all: household and commercial e-waste (Art. 3(p))"
        }
       ]
      ],
      [
       [
        {
         "t": "producers through registered 'unidades de cumplimiento' (individual or collective compliance units) under…"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/cos94166.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Dominican Republic (DO)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "fridges/AC, TVs, monitors, tablets, laptops, lamps, large appliances, audio, AV players/boxes, printers, servers/network, medical, instruments, vending, solar PV, small appliances, toys, tools, phones, desktops,…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "EEE up to 1,000 V AC / 1,500 V DC; EU-style 6 categories: screens > 100 cm2; large = any external dimension > 50 cm;…"
        }
       ]
      ],
      [
       [
        {
         "t": "all: household and non-household generators (large generators must file their own RAEE management plans)"
        }
       ]
      ],
      [
       [
        {
         "t": "producers (manufacturers, assemblers, importers, remanufacturers, refurbishers) via individual or collective…"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/dom218394.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Ecuador (EC)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "categories"
        }
       ]
      ],
      [
       [
        {
         "t": "phones"
        }
       ]
      ],
      [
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
         "t": "household-origin RAEE (AM MAATE-2022-067); mobile phones (AM 191/2013)"
        }
       ]
      ],
      [
       [
        {
         "t": "producers (importers, assemblers, manufacturers) through MAATE-approved integrated management programmes…"
        }
       ]
      ],
      [
       [
        {
         "t": "ambiente.gob.ec",
         "href": "https://www.ambiente.gob.ec/wp-content/uploads/downloads/2022/07/Acuerdo-Ministerial-Nro.-MAATE-2022-067.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "suiadoc.ambiente.gob.ec",
         "href": "http://suiadoc.ambiente.gob.ec/documents/10179/249439/AM+191+pdf_txt.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Honduras (HN)"
        }
       ]
      ],
      [
       [
        {
         "t": "partial"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "lamps, instruments"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "only mercury-added products (Minamata Annex A: CFLs and linear fluorescent lamps above the Hg limits, HPMV lamps,…"
        }
       ]
      ],
      [
       [
        {
         "t": "producers and importers of mercury-added products"
        }
       ]
      ],
      [
       [
        {
         "t": "producers/importers via post-consumer programmes"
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
         "t": "Peru (PE)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "categories"
        }
       ]
      ],
      [
       [
        {
         "t": "large appliances, fridges/AC, small appliances, desktops, laptops, monitors, printers, peripherals, phones, TVs, audio, AV players/boxes, lamps, tools, toys, game consoles, medical, instruments, vending"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "mandatory targets only for mass-consumption EEE ('AEE de consumo masivo') identified by Nandina tariff subheading;…"
        }
       ]
      ],
      [
       [
        {
         "t": "producers (manufacturers, importers), distributors, retailers, generators and RAEE operators nationwide"
        }
       ]
      ],
      [
       [
        {
         "t": "producers through individual or collective management systems (sistemas de manejo) with approved RAEE…"
        }
       ]
      ],
      [
       [
        {
         "t": "gob.pe",
         "href": "https://www.gob.pe/institucion/minam/informes-publicaciones/1503643-regimen-especial-de-gestion-y-manejo-de-residuos-de-aparatos-electricos-y-electronicos"
        },
        {
         "t": " · "
        },
        {
         "t": "cdn.www.gob.pe",
         "href": "https://cdn.www.gob.pe/uploads/document/file/7911255/6660193-proyecto-decreto-supremo-aprueba-regimen-especial-gestion-y-manejo-de-residuos-de-aparatos-electricos-y-electronicos-raee.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Uruguay (UY)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "TVs, monitors, desktops, laptops, tablets, phones, printers, peripherals, AV players/boxes, game consoles, audio, small appliances, large appliances, fridges/AC, lamps, tools, toys, instruments, servers/network,…"
        }
       ]
      ],
      [
       [
        {
         "t": "medical, e-bikes/scooters"
        }
       ]
      ],
      [
       [
        {
         "t": "none in the decree; Ministry may set product categories (Art. 7) and an indicative list of…"
        }
       ]
      ],
      [
       [
        {
         "t": "AEE-G (general use: homes, commerce, industry) under producer plans; AEE-NG (specialised equipment) managed…"
        }
       ]
      ],
      [
       [
        {
         "t": "manufacturers and importers of AEE-G through contributions (aportes) to approved individual or collective…"
        }
       ]
      ],
      [
       [
        {
         "t": "impo.com.uy",
         "href": "https://www.impo.com.uy/bases/decretos-reglamento/292-2024"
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
     "t": "No rule found: Belize, Guatemala, Jamaica, Panama, Paraguay, El Salvador, Trinidad and Tobago."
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
     "t": "Ghana's Environmental Protection Act 2025 repealed Act 917 but keeps the advance eco levy and L.I. 2250, and adds an e-waste fund. Tanzania's communications regulator charges an advance eco levy per unit (US$1.50 for computers and phones) and leaves take-back optional."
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
         "t": "Verdict"
        }
       ]
      ],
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
         "t": "In scope"
        }
       ]
      ],
      [
       [
        {
         "t": "Out (named)"
        }
       ]
      ],
      [
       [
        {
         "t": "Thresholds"
        }
       ]
      ],
      [
       [
        {
         "t": "Whose waste"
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
         "t": "Côte d'Ivoire (CI)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "categories"
        }
       ]
      ],
      [
       [
        {
         "t": "large appliances, fridges/AC, small appliances, desktops, laptops, tablets, phones, printers, peripherals, servers/network, monitors, TVs, audio, AV players/boxes, game consoles, lamps, tools, toys, medical,…"
        }
       ]
      ],
      [
       [
        {
         "t": "household luminaires (fluorescent-lamp fittings for domestic use), filament bulbs, large stationary industrial tools, implanted or…"
        }
       ]
      ],
      [
       [
        {
         "t": "Annex 1 WEEE-style 10 categories; no voltage cap"
        }
       ]
      ],
      [
       [
        {
         "t": "all"
        }
       ]
      ],
      [
       [
        {
         "t": "national manufacturers, importers and distributors of EEE via an écotaxe (financial contribution) to fund…"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/IVC187371.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Cameroon (CM)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "categories"
        }
       ]
      ],
      [
       [
        {
         "t": "large appliances, fridges/AC, small appliances, desktops, laptops, tablets, phones, printers, peripherals, servers/network, monitors, TVs, audio, AV players/boxes, game consoles, lamps, tools, toys, medical,…"
        }
       ]
      ],
      [
       [
        {
         "t": "household luminaires, filament bulbs, large stationary industrial tools, implanted or infected medical products, state-security equipment,…"
        }
       ]
      ],
      [
       [
        {
         "t": "EEE rated <=1000 V AC / 1500 V DC within Annex I categories; tools exclude large stationary industrial tools; medical…"
        }
       ]
      ],
      [
       [
        {
         "t": "household WEEE plus professional equipment similar to household equipment"
        }
       ]
      ],
      [
       [
        {
         "t": "producers via an individual approved system or a financial contribution to a permitted collective body…"
        }
       ]
      ],
      [
       [
        {
         "t": "pseau.org",
         "href": "https://www.pseau.org/outils/ouvrages/minepded_arrete_conjoint_n_005_minepded_mincommerce_du_24_octobre_2012_fixant_les_conditions_specifiques_de_gestion_des_equipements_electriques_et_electroniques_ainsi_que_l_elimination_des_dechets_issus_de_ces_equipements_2012.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Ethiopia (ET)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "large appliances, fridges/AC, small appliances, desktops, monitors, laptops, tablets, printers, peripherals, servers/network, phones, TVs, AV players/boxes, audio, game consoles, toys, medical, instruments, lamps,…"
        }
       ]
      ],
      [
       [
        {
         "t": "radioactive equipment"
        }
       ]
      ],
      [
       [
        {
         "t": "Annex One list (10 headings incl. large/small household, IT and telecom, consumer, leisure and sports, medical,…"
        }
       ]
      ],
      [
       [
        {
         "t": "all: producers, importers, distributors, consumers and recyclers"
        }
       ]
      ],
      [
       [
        {
         "t": "producers and importers (take-back systems, funding recycling)"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/eth216623.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Ghana (GH)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "categories"
        }
       ]
      ],
      [
       [
        {
         "t": "large appliances, fridges/AC, small appliances, desktops, laptops, tablets, phones, printers, peripherals, TVs, audio, AV players/boxes, lamps, tools, toys, game consoles, medical, instruments, vending, monitors"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "none in the list; eco-levy applies only to HS lines in the Act 917 Fifth Schedule"
        }
       ]
      ],
      [
       [
        {
         "t": "all"
        }
       ]
      ],
      [
       [
        {
         "t": "manufacturers and importers of new EEE pay an advance eco levy (collected via an External Service Provider)…"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/gha206927.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/gha232276.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Kenya (KE)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "large appliances, fridges/AC, small appliances, desktops, laptops, tablets, phones, printers, peripherals, servers/network, TVs, audio, AV players/boxes, lamps, tools, toys, game consoles, medical, instruments"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "in-force regs list EEE as one line (item 3) with no categories; the draft defines EEE as up to 1000 V AC/1500 V DC…"
        }
       ]
      ],
      [
       [
        {
         "t": "all"
        }
       ]
      ],
      [
       [
        {
         "t": "importers pay KShs 150 per item at the point of import for an EPR certificate; producers fund compliance…"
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
         "href": "https://nema.go.ke/wp-content/uploads/2025/11/ELECTRICAL-AND-ELECTRONIC-WASTE-MANAGEMENT-REGULATIONS-2025-FOR-PUBLICATION-min.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Nigeria (NG)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "categories"
        }
       ]
      ],
      [
       [
        {
         "t": "large appliances, fridges/AC, small appliances, desktops, laptops, tablets, phones, printers, peripherals, servers/network, solar PV, TVs, audio, AV players/boxes, lamps, tools, toys, game consoles, medical,…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "none stated; lighting category excludes filament bulbs; tools exclude large-scale stationary industrial tools; medical…"
        }
       ]
      ],
      [
       [
        {
         "t": "all: consumers and bulk consumers; manufacturers, importers, distributors and retailers all have duties"
        }
       ]
      ],
      [
       [
        {
         "t": "manufacturers and importers of new and used EEE pay recycling fees to the PRO (EPRON), market-share basis…"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/nig225823.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Rwanda (RW)"
        }
       ]
      ],
      [
       [
        {
         "t": "partial"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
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
         "t": "all"
        }
       ]
      ],
      [
       [
        {
         "t": "planned: producers via EPR fee to a single PRO (Private Sector Federation) collected through RRA/RICA import…"
        }
       ]
      ],
      [
       [
        {
         "t": "rwandalii.org",
         "href": "https://rwandalii.org/akn/rw/officialGazette/government-gazette/2018-07-30/31/mul@2018-07-30"
        },
        {
         "t": " · "
        },
        {
         "t": "rura.rw",
         "href": "https://www.rura.rw/fileadmin/Documents/ICT/Laws/Draft_regulation_for_the_management_of_waste_from_electrical_and_electronic_equipment_.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Tanzania (TZ)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "categories"
        }
       ]
      ],
      [
       [
        {
         "t": "large appliances, fridges/AC, small appliances, desktops, laptops, tablets, phones, printers, peripherals, servers/network, TVs, audio, AV players/boxes, lamps, tools, toys, medical, instruments, vending, monitors"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "none; WEEE-style category list with 'others of the same nature'"
        }
       ]
      ],
      [
       [
        {
         "t": "all: consumers and bulk consumers must return e-waste via dealers or take-back"
        }
       ]
      ],
      [
       [
        {
         "t": "manufacturers and authorised dealers, individually or via a collective scheme"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/tan215574.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "tanzlii.org",
         "href": "https://tanzlii.org/en/akn/tz/act/gn/2024/886/eng@2024-11-01"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Uganda (UG)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "everything electrical"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "none"
        }
       ]
      ],
      [
       [
        {
         "t": "all; local governments may charge industries, commercial enterprises and institutions for receiving e-waste"
        }
       ]
      ],
      [
       [
        {
         "t": "product stewards (importers, distributors, sellers) bear take-back; no fee set"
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
         "t": "South Africa (ZA)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "everything electrical"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "EEE = equipment dependent on electric currents/electromagnetic fields, rated <=1000 V AC / 1500 V DC; classes: large…"
        }
       ]
      ],
      [
       [
        {
         "t": "all EEE placed on the market (post-consumer and end-user waste); no household-only limit in the notice"
        }
       ]
      ],
      [
       [
        {
         "t": "producers (manufacturers, converters, refurbishers, importers of new and used EEE, brand owners) via an EPR…"
        }
       ]
      ],
      [
       [
        {
         "t": "gov.za",
         "href": "https://www.gov.za/sites/default/files/gcis_document/202011/43880gon1185.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "gov.za",
         "href": "https://www.gov.za/sites/default/files/gcis_document/202011/43881gon1186.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Zambia (ZM)"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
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
         "t": "none"
        }
       ]
      ],
      [
       [
        {
         "t": "manufacturers, retailers, importers and commercial distributors"
        }
       ]
      ],
      [
       [
        {
         "t": "registration fee by each manufacturer, retailer or importer; collection measures to be specified by ZEMA"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/zam228997.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/zam225022.pdf"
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
     "t": "No rule found: Botswana, Egypt, Morocco, Mauritius, Malawi, Mozambique, Namibia, Seychelles, Senegal, Tunisia, Zimbabwe."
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
     "t": "Australia's national scheme covers TVs, computers and peripherals; Victoria, South Australia and Western Australia ban e-waste from landfill, and New South Wales has a draft solar panel scheme and folds e-bikes and e-scooters into its battery scheme. Queensland and Tasmania have no e-waste landfill ban or regulation. New Zealand has declared e-products a priority product but has no scheme yet."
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
         "t": "Verdict"
        }
       ]
      ],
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
         "t": "In scope"
        }
       ]
      ],
      [
       [
        {
         "t": "Out (named)"
        }
       ]
      ],
      [
       [
        {
         "t": "Thresholds"
        }
       ]
      ],
      [
       [
        {
         "t": "Whose waste"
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
         "t": "AU"
        }
       ]
      ],
      [
       [
        {
         "t": "applies"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "TVs, monitors, desktops, laptops, tablets, printers, peripherals, cables/chargers"
        }
       ]
      ],
      [
       [
        {
         "t": "phones, audio, AV players/boxes, game consoles, small appliances, large appliances, fridges/AC, lamps, solar PV, vapes, tools, toys,…"
        }
       ]
      ],
      [
       [
        {
         "t": "no size floor; liable parties = constitutional corporations importing/manufacturing >5,000 TVs or >5,000…"
        }
       ]
      ],
      [
       [
        {
         "t": "free collection for products used for personal/domestic/household purposes or by small businesses (2 of 3:…"
        }
       ]
      ],
      [
       [
        {
         "t": "liable parties (importers/manufacturers over threshold) via an approved co-regulatory arrangement, by share…"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.gov.au",
         "href": "https://legislation.gov.au/F2021L00624/asmade/2021-05-25/text/original/epub/OEBPS/document_1/document_1.html"
        },
        {
         "t": " · "
        },
        {
         "t": "consult.dcceew.gov.au",
         "href": "https://consult.dcceew.gov.au/regulation-small-electrical-products-solar-pv"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "New South Wales (AU-NSW)"
        }
       ]
      ],
      [
       [
        {
         "t": "partial"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "e-bikes/scooters, solar PV"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "batteries scheme: removable rechargeable batteries and power banks <=5 kg; e-micromobility batteries any weight (whole…"
        }
       ]
      ],
      [
       [
        {
         "t": "brand owners supplying regulated products into NSW"
        }
       ]
      ],
      [
       [
        {
         "t": "brand owners via appointed Product Stewardship Organisations (fees per product supplied; amounts not…"
        }
       ]
      ],
      [
       [
        {
         "t": "epa.nsw.gov.au",
         "href": "https://www.epa.nsw.gov.au/news/epamedia/260921-nsw-leads-australia-with-new-solar-panel-recycling-mandate"
        },
        {
         "t": " · "
        },
        {
         "t": "epa.nsw.gov.au",
         "href": "https://www.epa.nsw.gov.au/Your-environment/Recycling-and-reuse/warr-strategy/product-stewardship-schemes/batteries"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "South Australia (AU-SA)"
        }
       ]
      ],
      [
       [
        {
         "t": "partial"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "everything electrical (incl. e-bikes)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "none"
        }
       ]
      ],
      [
       [
        {
         "t": "all (any person disposing at a landfill depot; landfill operators must not receive)"
        }
       ]
      ],
      [
       [
        {
         "t": "n/a (disposal ban)"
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
         "t": "Victoria (AU-VIC)"
        }
       ]
      ],
      [
       [
        {
         "t": "partial"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "TVs, monitors, desktops, laptops, tablets, phones, printers, peripherals, AV players/boxes, game consoles, audio, small appliances, large appliances, fridges/AC, lamps, solar PV, vapes, tools, toys, medical,…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "none; exceptions: smoke detectors, and e-waste dispersed in negligible quantities in other waste"
        }
       ]
      ],
      [
       [
        {
         "t": "all (landfill licence condition: landfills may not receive e-waste); households told it is illegal to put…"
        }
       ]
      ],
      [
       [
        {
         "t": "n/a (disposal ban); collection funded by state grants and national schemes"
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
         "t": "Western Australia (AU-WA)"
        }
       ]
      ],
      [
       [
        {
         "t": "partial"
        }
       ]
      ],
      [
       [
        {
         "t": "list"
        }
       ]
      ],
      [
       [
        {
         "t": "TVs, monitors, desktops, laptops, tablets, phones, printers, peripherals, servers/network, cables/chargers, lamps, large appliances, fridges/AC, vending, medical"
        }
       ]
      ],
      [
       [
        {
         "t": "small appliances, toys, vapes, solar PV"
        }
       ]
      ],
      [
       [
        {
         "t": "Medical devices only if they would not fit in a 50 x 50 x 50 cm container; large appliances and temperature exchange…"
        }
       ]
      ],
      [
       [
        {
         "t": "e-waste service providers, significant entities (business or public entity with >=200 employees or >=5 t…"
        }
       ]
      ],
      [
       [
        {
         "t": "n/a (disposal ban)"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.wa.gov.au",
         "href": "https://www.legislation.wa.gov.au/legislation/prod/filestore.nsf/FileURL/mrdoc_47040.pdf/$FILE/Waste%20Avoidance%20and%20Resource%20Recovery%20%28e-waste%29%20Regulations%202024%20-%20%5B00-00-00%5D.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "New Zealand (NZ)"
        }
       ]
      ],
      [
       [
        {
         "t": "partial"
        }
       ]
      ],
      [
       [
        {
         "t": "open"
        }
       ]
      ],
      [
       [
        {
         "t": "TVs, monitors, desktops, laptops, tablets, phones, printers, peripherals, AV players/boxes, game consoles, audio, small appliances, large appliances, fridges/AC, lamps, solar PV, tools, toys, medical, instruments,…"
        }
       ]
      ],
      [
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
         "t": "not set - no scheme regulations"
        }
       ]
      ],
      [
       [
        {
         "t": "not set (TechCollect NZ co-design recommendations not adopted in regulation as of 2026-12)"
        }
       ]
      ],
      [
       [
        {
         "t": "environment.govt.nz",
         "href": "https://environment.govt.nz/what-government-is-doing/areas-of-work/waste/product-stewardship/priority-product-stewardship/"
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
     "t": "No rule found: Australian Capital Territory, Northern Territory, Queensland, Tasmania, Fiji, Papua New Guinea, Vanuatu, Samoa."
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
     "t": "A law sets what's covered. How a producer actually complies is the other half: join a producer responsibility organization (PRO), pay a state body or fund, or run its own plan. \"Competing PROs\" means producers choose among several approved organizations; \"One PRO\" means one organization per product stream; \"Each producer's own plan\" means a manufacturer files its own plan or meets its own target, usually through a recycler. Where a market has more than six schemes, the largest are named and the official list is linked. Rows marked \"not yet confirmed\" come from secondary sources because the official list couldn't be reached; check them before you rely on them."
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
         "t": "State body or fund"
        }
       ]
      ],
      [
       [
        {
         "t": "CalRecycle (Covered Electronic Waste Recycling Program)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: CalRecycle (manufacturer sales reports); CDTFA collects the fee"
        }
       ]
      ],
      [
       [
        {
         "t": "calrecycle.ca.gov",
         "href": "https://calrecycle.ca.gov/electronics/"
        }
       ]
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
         "t": "No collective route"
        }
       ]
      ],
      [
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
         "t": "cdphe.colorado.gov",
         "href": "https://cdphe.colorado.gov/hm/epr-program"
        }
       ]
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
         "t": "Mixed"
        }
       ]
      ],
      [
       [
        {
         "t": "Electronics Recycling Coordination Clearinghouse (ERCC) (registration portal and market-share data for CT, ME, VT…); Thermostat Recycling Corporation (TRC) (mercury thermostats)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: CT DEEP via ERCC eCycle Registration · "
        },
        {
         "t": "official list",
         "href": "https://portal.ct.gov/deep/reduce-reuse-recycle/electronics/requirements-for-manufacturers"
        }
       ]
      ],
      [
       [
        {
         "t": "portal.ct.gov",
         "href": "https://portal.ct.gov/deep/reduce-reuse-recycle/electronics/requirements-for-manufacturers"
        }
       ]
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
         "t": "register: DC Department of Energy and Environment · "
        },
        {
         "t": "official list",
         "href": "https://doee.dc.gov/ecycle"
        }
       ]
      ],
      [
       [
        {
         "t": "code.dccouncil.gov",
         "href": "https://code.dccouncil.gov/us/dc/council/code/sections/8-1041.04"
        }
       ]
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
         "t": "register: Hawaii Department of Health, Solid and Hazardous Waste Branch"
        }
       ]
      ],
      [
       [
        {
         "t": "health.hawaii.gov",
         "href": "https://health.hawaii.gov/ewaste/"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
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
         "t": "Each producer's own plan"
        }
       ]
      ],
      [
       [
        {
         "t": "ERRO clearinghouse (Illinois) (covered electronic devices (computers, monitors, printers,…); National Center for Electronics Recycling (NCER) (administers manufacturer clearinghouses and share…)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Illinois EPA"
        }
       ]
      ],
      [
       [
        {
         "t": "epa.illinois.gov",
         "href": "https://epa.illinois.gov/topics/waste-management/materials-management/electronics-recycling1/manufacturers/program-plans.html"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Indiana"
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
         "t": "register: IDEM (Re-TRAC)"
        }
       ]
      ],
      [
       [
        {
         "t": "in.gov",
         "href": "https://www.in.gov/idem/recycle/indiana-e-cycle/"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Kansas"
        }
       ]
      ],
      [
       [
        {
         "t": "No collective route"
        }
       ]
      ],
      [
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
         "t": "kdhe.ks.gov",
         "href": "https://www.kdhe.ks.gov/"
        }
       ]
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
         "t": "Each producer's own plan"
        }
       ]
      ],
      [
       [
        {
         "t": "Electronics Recycling Coordination Clearinghouse (ERCC)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Maine DEP (or ERCC portal) · "
        },
        {
         "t": "official list",
         "href": "https://www.maine.gov/dep/waste/ewaste/documents/2025%20Approved%20consolidators.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "legislature.maine.gov",
         "href": "https://legislature.maine.gov/statutes/38/title38sec1610.html"
        }
       ]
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
         "t": "Mixed"
        }
       ]
      ],
      [
       [
        {
         "t": "Maryland Department of the Environment (State Recycling Trust Fund)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Maryland Department of the Environment · "
        },
        {
         "t": "official list",
         "href": "https://mde.maryland.gov/eCycling"
        }
       ]
      ],
      [
       [
        {
         "t": "mde.maryland.gov",
         "href": "https://mde.maryland.gov/eCycling"
        }
       ]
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
         "t": "No collective route"
        }
       ]
      ],
      [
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
         "t": "resource-recycling.com",
         "href": "https://www.resource-recycling.com/e-scrap/2026/11/02/electronics-recycling-legislation-evolves-with-devices/"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Michigan"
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
         "t": "register: Michigan EGLE · "
        },
        {
         "t": "official list",
         "href": "https://www.michigan.gov/egle/about/organization/materials-management/ewaste/manufacturer-takeback-list"
        }
       ]
      ],
      [
       [
        {
         "t": "michigan.gov",
         "href": "https://www.michigan.gov/egle/about/Organization/Materials-Management/Ewaste/takeback-program"
        }
       ]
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
         "t": "register: Minnesota Pollution Control Agency"
        }
       ]
      ],
      [
       [
        {
         "t": "pca.state.mn.us",
         "href": "https://www.pca.state.mn.us/business-with-us/electronics-recycling"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Missouri"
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
         "t": "register: Missouri DNR Waste Management Program (Registered Computer Equipment… · "
        },
        {
         "t": "official list",
         "href": "https://dnr.mo.gov/waste-recycling/reduce-reuse-recycle/what-to-do-with-specific/electronics/registered-computer-equipment-manufacturers-list"
        }
       ]
      ],
      [
       [
        {
         "t": "revisor.mo.gov",
         "href": "https://revisor.mo.gov/main/OneSection.aspx?section=260.1053"
        }
       ]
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
         "t": "No collective route"
        }
       ]
      ],
      [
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
         "t": "des.nh.gov",
         "href": "https://www.des.nh.gov/"
        }
       ]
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
         "t": "register: NJ DEP"
        }
       ]
      ],
      [
       [
        {
         "t": "nj.gov",
         "href": "https://www.nj.gov/dep/dshw/ewaste/manufacturers.html"
        }
       ]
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
         "t": "Competing PROs"
        }
       ]
      ],
      [
       [
        {
         "t": "Electronic Manufacturers Recycling Management Co. (MRM) (TVs, computers, monitors, printers and other covered devices); Dynamic Lifecycle Innovations (DLI) (covered electronic equipment); Thermostat Recycling Corporation (TRC) (mercury thermostats)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: NY DEC · "
        },
        {
         "t": "official list",
         "href": "https://dec.ny.gov/environmental-protection/recycling-composting/electronic-waste-recycling/covered-electronic-equipment-manufacturer-requirements"
        }
       ]
      ],
      [
       [
        {
         "t": "dec.ny.gov",
         "href": "https://dec.ny.gov/environmental-protection/recycling-composting/electronic-waste-recycling"
        }
       ]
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
         "t": "deq.nc.gov",
         "href": "https://deq.nc.gov/about/divisions/waste-management/solid-waste-section/special-wastes-and-alternative-handling/electronics-management"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Oklahoma"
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
         "t": "register: Oklahoma DEQ"
        }
       ]
      ],
      [
       [
        {
         "t": "oklahoma.gov",
         "href": "https://oklahoma.gov/deq/divisions/land-protection/sust-materials-management/recycling/electronics-recycling/ocera.html"
        }
       ]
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
         "t": "Electronic Manufacturers Recycling Management Co. (MRM)"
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
         "href": "https://www.oregon.gov/deq/ecycles/Documents/ecListProPROs.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "oregon.gov",
         "href": "https://www.oregon.gov/deq/ecycles/pages/ecycles2026.aspx"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Pennsylvania"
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
         "t": "pa.gov",
         "href": "https://www.pa.gov/agencies/dep/programs-and-services/waste-programs/recycling-in-pennsylvania/electronics-recycling/manufacturer-requirements"
        }
       ]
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
         "t": "State body or fund"
        }
       ]
      ],
      [
       [
        {
         "t": "Rhode Island Resource Recovery Corporation (RIRRC)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: RI DEM"
        }
       ]
      ],
      [
       [
        {
         "t": "dem.ri.gov",
         "href": "https://dem.ri.gov/programs/wastemanagement/facilities/e-waste.php"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "South Carolina"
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
         "t": "ERRO clearinghouse (South Carolina) (consumer computers, laptops, tablets, printers, monitors,…); National Center for Electronics Recycling (NCER) (administers manufacturer clearinghouses and share…)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: SC Department of Environmental Services"
        }
       ]
      ],
      [
       [
        {
         "t": "scstatehouse.gov",
         "href": "https://www.scstatehouse.gov/code/t48c060.php"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Texas"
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
         "t": "register: TCEQ"
        }
       ]
      ],
      [
       [
        {
         "t": "tceq.texas.gov",
         "href": "https://www.tceq.texas.gov/p2/recycle/electronics/manufacturer-list.html"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Utah"
        }
       ]
      ],
      [
       [
        {
         "t": "No collective route"
        }
       ]
      ],
      [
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
         "t": "le.utah.gov",
         "href": "https://le.utah.gov/xcode/Title19/Chapter6/C19-6-S1202_2025050720250507.html"
        }
       ]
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
         "t": "State body or fund"
        }
       ]
      ],
      [
       [
        {
         "t": "Vermont E-Cycles State Standard Plan (Agency of Natural Resources;… (computers, tablets, monitors, printers, TVs); Mercury Lamp Recyclers Association (MLRA) (mercury-containing lamps (CFL, linear fluorescent, some HID)); Thermostat Recycling Corporation (TRC) (mercury thermostats)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Vermont Agency of Natural Resources (anrweb.vt.gov E-Cycles registration) · "
        },
        {
         "t": "official list",
         "href": "https://anrweb.vt.gov/DEC/EWaste/eWasteP1.aspx"
        }
       ]
      ],
      [
       [
        {
         "t": "dec.vermont.gov",
         "href": "https://dec.vermont.gov/content/e-cycles-retailers-and-manufacturers"
        }
       ]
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
         "t": "register: Virginia DEQ (Computer Manufacturer Registration Form) · "
        },
        {
         "t": "official list",
         "href": "https://www.deq.virginia.gov/land-waste/waste-management/recycling/statewide-recycling-programs/computer-electronics-recycling"
        }
       ]
      ],
      [
       [
        {
         "t": "law.lis.virginia.gov",
         "href": "https://law.lis.virginia.gov/vacode/title10.1/chapter14/section10.1-1425.27/"
        }
       ]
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
         "t": "State body or fund"
        }
       ]
      ],
      [
       [
        {
         "t": "Washington Materials Management & Financing Authority (WMMFA) (TVs, computers, laptops, monitors, tablets, e-readers); Mercury Lamp Recyclers Association (MLRA) (mercury-containing lamps (CFL, linear fluorescent, some HID))"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Washington Department of Ecology · "
        },
        {
         "t": "official list",
         "href": "https://fortress.wa.gov/ecy/ecyclepublic/UILists/manufacturer.aspx"
        }
       ]
      ],
      [
       [
        {
         "t": "ecology.wa.gov",
         "href": "https://ecology.wa.gov/Waste-Toxics/Reducing-recycling-waste/Electronics"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "West Virginia"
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
         "t": "West Virginia DEP (Covered Electronic Devices Takeback Program fund)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: West Virginia DEP"
        }
       ]
      ],
      [
       [
        {
         "t": "code.wvlegislature.gov",
         "href": "https://code.wvlegislature.gov/22-15A-25/"
        }
       ]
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
         "t": "register: Wisconsin DNR"
        }
       ]
      ],
      [
       [
        {
         "t": "dnr.wisconsin.gov",
         "href": "https://dnr.wisconsin.gov/topic/Ecycle/manufacturers.html"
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
         "t": "State body or fund"
        }
       ]
      ],
      [
       [
        {
         "t": "Alberta Recycling Management Authority (ARMA)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: ARMA registry: suppliers selling or importing designated electronics must…"
        }
       ]
      ],
      [
       [
        {
         "t": "albertarecycling.ca",
         "href": "https://www.albertarecycling.ca/"
        }
       ]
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
         "t": "Mixed"
        }
       ]
      ],
      [
       [
        {
         "t": "Electronic Products Recycling Association (EPRA) (electronic and electrical products (plan approved Sept…); Product Care Recycling (lamps and lighting equipment); Call2Recycle (e-transport products (plan approved July 2024)); Canadian Beverage Association (refrigeration units (plan approved Feb 2025))"
        }
       ]
      ],
      [
       [
        {
         "t": "register: BC Ministry of Environment (approved plans) · "
        },
        {
         "t": "official list",
         "href": "https://www2.gov.bc.ca/gov/content/environment/waste-management/recycling/epr-plans-and-reports"
        }
       ]
      ],
      [
       [
        {
         "t": "www2.gov.bc.ca",
         "href": "https://www2.gov.bc.ca/gov/content/environment/waste-management/recycling/epr-plans-and-reports"
        }
       ]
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
         "t": "No collective route"
        }
       ]
      ],
      [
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
         "t": "canada.ca",
         "href": "https://www.canada.ca/en/environment-climate-change/services/managing-reducing-waste/cross-border-regulations/cross-border.html"
        }
       ]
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
         "t": "EPRA Manitoba"
        }
       ]
      ],
      [
       [
        {
         "t": "register: EPRA steward registration"
        }
       ]
      ],
      [
       [
        {
         "t": "recyclemy-assets.com",
         "href": "https://www.recyclemy-assets.com/1780319839-epra-mb-obligated-products-definitions-june-2026.pdf"
        }
       ]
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
         "t": "register: SEMARNAT (registration of planes de manejo under NOM-161) · not yet confirmed from an official source"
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
         "t": "EPRA New Brunswick"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Recycle NB (producer registration)"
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
         "t": "Newfoundland and Labrador"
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
         "t": "EPRA Newfoundland and Labrador"
        }
       ]
      ],
      [
       [
        {
         "t": "register: MMSB (Multi-Materials Stewardship Board) oversees"
        }
       ]
      ],
      [
       [
        {
         "t": "recyclemy-assets.com",
         "href": "https://www.recyclemy-assets.com/1780319839-epra-nl-obligated-products-definitions-june-2026.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Northwest Territories"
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
         "t": "Government of the Northwest Territories (Environment Fund) (listed electronics (surcharge program)); Alberta Recycling Management Authority (ARMA) (administers revenue collection under GNWT contract)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Distributors register with the program (aligned with Alberta; large online…"
        }
       ]
      ],
      [
       [
        {
         "t": "gov.nt.ca",
         "href": "https://www.gov.nt.ca/ecc/en/services/waste-reduction-and-recycling/electronics-recycling-program"
        }
       ]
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
         "t": "EPRA Nova Scotia"
        }
       ]
      ],
      [
       [
        {
         "t": "register: EPRA steward registration"
        }
       ]
      ],
      [
       [
        {
         "t": "recyclemy-assets.com",
         "href": "https://www.recyclemy-assets.com/1780319839-epra-ns-obligated-products-definitions-june-2026.pdf"
        }
       ]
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
         "t": "Electronic Products Recycling Association (EPRA); Quantum Lifecycle Partners; Ryse Solutions Ontario; Landbell Canada (formerly H2 Compliance); RLG Systems Canada; 13 in all"
        }
       ]
      ],
      [
       [
        {
         "t": "register: RPRA Registry (registry.rpra.ca) · "
        },
        {
         "t": "official list",
         "href": "https://rpra.ca/programs/ittav/pros/"
        }
       ]
      ],
      [
       [
        {
         "t": "rpra.ca",
         "href": "https://rpra.ca/programs/ittav/pros/"
        }
       ]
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
         "t": "EPRA PEI"
        }
       ]
      ],
      [
       [
        {
         "t": "register: EPRA steward registration"
        }
       ]
      ],
      [
       [
        {
         "t": "recyclemy-assets.com",
         "href": "https://www.recyclemy-assets.com/1780319839-epra-pei-obligated-products-definitions-june-2026.pdf"
        }
       ]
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
         "t": "Mixed"
        }
       ]
      ],
      [
       [
        {
         "t": "EPRA-Quebec (ARPE-Quebec) (electronic products); GoRecycle (household appliances and air conditioners); SORAC (Societe de recuperation des appareils commerciaux) (commercial appliances/refrigeration); AGRP (RecycFluo) (mercury lamps)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Recyc-Quebec (recognises organizations) · "
        },
        {
         "t": "official list",
         "href": "https://www.recyc-quebec.gouv.qc.ca/sites/default/files/documents/fiche-vue-ensemble-produits-rep.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "recyc-quebec.gouv.qc.ca",
         "href": "https://www.recyc-quebec.gouv.qc.ca/entreprises-organismes/se-conformer/responsabilite-elargie-producteurs/appareils-menagers"
        }
       ]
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
         "t": "EPRA Saskatchewan"
        }
       ]
      ],
      [
       [
        {
         "t": "register: EPRA steward registration"
        }
       ]
      ],
      [
       [
        {
         "t": "recyclemyelectronics.ca",
         "href": "https://recyclemyelectronics.ca/sk/product-definitions-and-ehf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Yukon"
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
         "t": "Government of Yukon (Environment Yukon, Recycling Fund)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Producers pay surcharge to the Minister"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/yu134406.pdf"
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
         "t": "ERA Elektro Recycling Austria (all WEEE, household and commercial); European Recycling Platform (ERP) Austria (all WEEE, household and commercial); Interzero Circular Solutions Europe (all WEEE, household and commercial); UFH Elektroaltgeräte Systembetreiber (all WEEE except gas-discharge lamps); UFH Altlampen Systembetreiber (gas-discharge lamps only); Elektroaltgeräte Koordinierungsstelle (EAK) (allocates pick-up of municipal WEEE by system mass share)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: EDM / USP register (edm.gv.at); reporting to EAK · "
        },
        {
         "t": "official list",
         "href": "https://www.bmluk.gv.at/themen/abfall-und-kreislaufwirtschaft/abfallsammlung-behandlung-und-verbringung/elektroaltgeraete/systeme/liste-eag.html"
        }
       ]
      ],
      [
       [
        {
         "t": "bmluk.gv.at",
         "href": "https://www.bmluk.gv.at/themen/abfall-und-kreislaufwirtschaft/abfallsammlung-behandlung-und-verbringung/elektroaltgeraete/systeme/liste-eag.html"
        }
       ]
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
         "t": "Recupel"
        }
       ]
      ],
      [
       [
        {
         "t": "official list",
         "href": "https://www.recupel.be/en/place-appliances-market/what-recupel-contribution"
        }
       ]
      ],
      [
       [
        {
         "t": "recupel.be",
         "href": "https://www.recupel.be/en/place-appliances-market/what-recupel-contribution"
        }
       ]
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
         "t": "One PRO"
        }
       ]
      ],
      [
       [
        {
         "t": "ZEOS eko-sistem d.o.o. (authorised system operator for WEEE in the Federation of BiH); Fond za zaštitu okoliša FBiH (environmental fund; WEEE management fee if not in a system)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: FBiH Environmental Protection Fund (waste information system)"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/bih149213.pdf"
        }
       ]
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
         "t": "Eltechresource (EEE, first licensed recovery organisation (2006)); Ecobultex (EEE collection (reported)); Greentech Bulgaria (EEE compliance scheme (reported))"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Executive Environment Agency waste information system · not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "barco.com",
         "href": "https://www.barco.com/en/about/sustainability/weee-compliance-bulgaria"
        }
       ]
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
         "t": "Fond za zaštitu okoliša i energetsku učinkovitost (FZOEU)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: FZOEU register of EEE placed on market"
        }
       ]
      ],
      [
       [
        {
         "t": "narodne-novine.nn.hr",
         "href": "https://narodne-novine.nn.hr/clanci/sluzbeni/2007_07_74_2327.html"
        }
       ]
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
         "t": "WEEE Cyprus Ltd (formerly Electrocyclosis)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Department of Environment, Ministry of Agriculture · not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "moa.gov.cy",
         "href": "https://www.moa.gov.cy/moa/environment/environmentnew.nsf/All/6BE9EE366213FCF9C22580260031D969/$file/envWeee.pdf"
        }
       ]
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
         "t": "Competing PROs"
        }
       ]
      ],
      [
       [
        {
         "t": "ELEKTROWIN (categories 1-6 incl. solar panels placed before 2013); ASEKOL (categories 1-6); EKOLAMP (categories 1-6); REMA Systém (categories 1-6); RETELA (categories 1-6); ČEZ Recyklace (solar panels only (4b))"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Ministry of Environment list of producers (Act 542/2020) · "
        },
        {
         "t": "official list",
         "href": "https://mzp.gov.cz/system/files/2025-06/OCEO-kolektivni_systemy_seznam-20250630.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "mzp.gov.cz",
         "href": "https://mzp.gov.cz/system/files/2025-06/OCEO-kolektivni_systemy_seznam-20250630.pdf"
        }
       ]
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
         "t": "Elretur (electronics); Recipo (electronics); ERP Denmark (electronics); RLG RENE (electronics); VANA (electronics); Emballage Indberetning (electronics)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: DPA-system producer register · "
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
         "t": "Eesti Elektroonikaromu (electronics and batteries); EES-Ringlus (electrical and electronic equipment)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: PROTO problem-product register (Environmental Board)"
        }
       ]
      ],
      [
       [
        {
         "t": "kliimaministeerium.ee",
         "href": "https://kliimaministeerium.ee/en/extendedproducerresponsibility"
        }
       ]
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
         "t": "SER-Tuottajayhteisö (EEE, lamps); ERP Finland (EEE); SELT (EEE); ICT Producers Co-operative (ICT equipment); Flip (EEE)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Producer Responsibility Register (Pirkanmaa ELY Centre) · "
        },
        {
         "t": "official list",
         "href": "https://www.ely-keskus.fi/en/web/tuottajavastuu/tuottajayhteisolle"
        }
       ]
      ],
      [
       [
        {
         "t": "ely-keskus.fi",
         "href": "https://www.ely-keskus.fi/en/web/tuottajavastuu/tuottajayhteisolle"
        }
       ]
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
         "t": "Competing PROs"
        }
       ]
      ],
      [
       [
        {
         "t": "ecosystem (household and professional EEE, lamps); Ecologic France (household and professional EEE); Soren (photovoltaic panels)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: ADEME SYDEREP (producer declarations)"
        }
       ]
      ],
      [
       [
        {
         "t": "ecosystem.eco",
         "href": "https://www.ecosystem.eco"
        }
       ]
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
         "t": "Competing PROs"
        }
       ]
      ],
      [
       [
        {
         "t": "Wasteless"
        }
       ]
      ],
      [
       [
        {
         "t": "register: EPR register (Ministry of Environmental Protection and Agriculture, Order… · "
        },
        {
         "t": "official list",
         "href": "https://mepa.gov.ge"
        },
        {
         "t": " · not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "leap.unep.org",
         "href": "https://leap.unep.org/en/countries/ge/national-legislation/resolution-no-326-2020-georgian-government-technical-regulation"
        }
       ]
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
         "t": "Competing PROs"
        }
       ]
      ],
      [
       [
        {
         "t": "stiftung elektro-altgeräte register (stiftung ear) (register and pick-up coordination for all EEE); take-e-back (household and professional EEE, compliance service); Interzero (household EEE and batteries, compliance service); Lightcycle (lamps); Reclay (EEE, compliance service)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: stiftung ear (Elektro-Altgeräte Register)"
        }
       ]
      ],
      [
       [
        {
         "t": "stiftung-ear.de",
         "href": "https://www.stiftung-ear.de"
        }
       ]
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
         "t": "Anakyklosi Syskevon A.E. (ElectroCycle) (EEE (household and professional)); Photokyklosi A.E. (lamps); Re-Lat A.E. (photovoltaic panels only); PV Revive A.E. (photovoltaic panels only); ANA.FO.S. A.E. (photovoltaic panels only)"
        }
       ]
      ],
      [
       [
        {
         "t": "official list",
         "href": "https://www.eoan.gr/sistimata-enallaktikis-diaxeirisis-aiie"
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
         "t": "MOHU MOL Hulladékgazdálkodási Zrt."
        }
       ]
      ],
      [
       [
        {
         "t": "register: MOHU Partner Portal (EPR registration), then waste authority"
        }
       ]
      ],
      [
       [
        {
         "t": "njt.jog.gov.hu",
         "href": "https://njt.jog.gov.hu/jogszabaly/2023-80-20-22"
        }
       ]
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
         "t": "Úrvinnslusjóður (Icelandic Recycling Fund)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: customs-based product charge (úrvinnslugjald)"
        }
       ]
      ],
      [
       [
        {
         "t": "urvinnslusjodur.is",
         "href": "https://www.urvinnslusjodur.is"
        }
       ]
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
         "t": "Competing PROs"
        }
       ]
      ],
      [
       [
        {
         "t": "WEEE Ireland (B2C WEEE); ERP Ireland (B2C WEEE); Producer Register Limited (registration of EEE and battery producers)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Producer Register Limited · "
        },
        {
         "t": "official list",
         "href": "https://www.epa.ie/our-services/compliance--enforcement/waste/weee/information-for-eee-producers/"
        }
       ]
      ],
      [
       [
        {
         "t": "epa.ie",
         "href": "https://www.epa.ie/our-services/compliance--enforcement/waste/weee/information-for-eee-producers/"
        }
       ]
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
         "t": "Competing PROs"
        }
       ]
      ],
      [
       [
        {
         "t": "Erion WEEE (household and professional WEEE); Ecodom (household appliances); Ecolight (lamps and electronics); Ecoem (EEE); Centro di Coordinamento RAEE (CdC RAEE) (allocates municipal pick-ups across systems); 14 in all"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Registro AEE, Italian Chamber of Commerce · "
        },
        {
         "t": "official list",
         "href": "https://www.registroaee.it/RicercaSCF"
        }
       ]
      ],
      [
       [
        {
         "t": "registroaee.it",
         "href": "https://www.registroaee.it"
        }
       ]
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
         "t": "Mixed"
        }
       ]
      ],
      [
       [
        {
         "t": "Latvijas Zaļais punkts (EEE, packaging); Zaļā josta (EEE, packaging, textiles, plastics); State Environmental Service (VVD) (supervises PROs exempt from natural resource tax)"
        }
       ]
      ],
      [
       [
        {
         "t": "official list",
         "href": "https://www.vvd.gov.lv/en/extended-producer-responsibility"
        },
        {
         "t": " · not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "vvd.gov.lv",
         "href": "https://www.vvd.gov.lv/en/extended-producer-responsibility"
        }
       ]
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
         "t": "Žaliasis taškas; Gamtos ateitis"
        }
       ]
      ],
      [
       [
        {
         "t": "official list",
         "href": "https://aaa.lrv.lt/en/extended-producer-responsibility/"
        },
        {
         "t": " · not yet confirmed from an official source"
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
         "t": "Ecotrel ASBL"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Environment Agency (e-RA tool; annual report by 30 April)"
        }
       ]
      ],
      [
       [
        {
         "t": "guichet.public.lu",
         "href": "https://guichet.public.lu/en/entreprises/urbanisme-environnement/dechets-subst-dangereuses/recyclage-valorisation-dechets/dechets-electriques.html"
        }
       ]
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
         "t": "WEEE Malta Ltd; WEEE Recycle (GreenPak Coop Society Ltd)"
        }
       ]
      ],
      [
       [
        {
         "t": "official list",
         "href": "https://era.org.mt/topic/extended-producer-responsibility-2/"
        }
       ]
      ],
      [
       [
        {
         "t": "era.org.mt",
         "href": "https://era.org.mt/topic/extended-producer-responsibility-2/"
        }
       ]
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
         "t": "Eco-Green (WEEE collective system (named in the Agency's 2021 report)); Moldcontrol (WEEE collective system (2021 report)); Colectez.EU (WEEE collective system (2021 report)); Univers Ecologic (WEEE collective system (2021 report)); Fundatia Eco Save (WEEE collective system with Agency waste permit (2021…)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Environment Agency list of registered producers (EPR)"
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
         "t": "Montenegro"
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
         "t": "register: Environmental Protection Agency · not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "leap.unep.org",
         "href": "https://leap.unep.org/en/countries/me/national-legislation/regulation-manner-and-procedure-establishment-system-taking"
        }
       ]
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
         "t": "Stichting OPEN (EEE incl. lamps and PV, via waste management contribution…); Wecycle (collection and recycling operator for OPEN, household…)"
        }
       ]
      ],
      [
       [
        {
         "t": "official list",
         "href": "https://www.stichting-open.org"
        }
       ]
      ],
      [
       [
        {
         "t": "stichting-open.org",
         "href": "https://www.stichting-open.org"
        }
       ]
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Ministry of Environment and Physical Planning (moepp.gov.mk) · not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "moepp.gov.mk",
         "href": "https://www.moepp.gov.mk/en-GB/uslugi/otpad"
        }
       ]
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
         "t": "Norsirk (WEEE); RENAS (all WEEE categories); ERP Norge (WEEE); Recipo (electronics (named in the Nordic Council table))"
        }
       ]
      ],
      [
       [
        {
         "t": "register: EE-registeret (Miljødirektoratet / Norwegian Environment Agency) · not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "pub.norden.org",
         "href": "https://pub.norden.org/temanord2024-513/appendix-4-collection-and-sorting-of-waste-in-the-nordics.html"
        }
       ]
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
         "t": "ElektroEko (EEE, one of the largest WEEE PROs); ERP Polska (EEE and packaging); TOM Organizacja Odzysku (EEE); ReElektro (EEE)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: BDO (Baza danych o produktach i opakowaniach oraz o gospodarce odpadami) · "
        },
        {
         "t": "official list",
         "href": "https://bdo.mos.gov.pl"
        }
       ]
      ],
      [
       [
        {
         "t": "eli.gov.pl",
         "href": "https://eli.gov.pl/api/acts/DU/2024/573/text.html"
        }
       ]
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
         "t": "Electrão (formerly Amb3E) (household and professional EEE); ERP Portugal (EEE; licence valid to 31 Dec 2034); Weee Cycle (EEE)"
        }
       ]
      ],
      [
       [
        {
         "t": "official list",
         "href": "https://apambiente.pt/residuos/reee"
        },
        {
         "t": " · not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "apambiente.pt",
         "href": "https://apambiente.pt/sites/default/files/_Residuos/FluxosEspecificosResiduos/REEE/informacao_minima_eg_sigreee.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "RU"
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
         "t": "register: Rosprirodnadzor (declaration of utilisation / ekosbor payment) · not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "rpn.gov.ru",
         "href": "https://www.rpn.gov.ru"
        }
       ]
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
         "t": "ECOTIC (EEE, first Romanian EEE PRO); Environ (EEE); Recolamp (lighting equipment); 14 in all"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Environmental Fund Administration (AFM) / Ministry of Environment licences · not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "ecotic.ro",
         "href": "https://www.ecotic.ro/wp-content/uploads/2025/01/ordin1494_2016.pdf"
        }
       ]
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
         "t": "register: Ministry of Environmental Protection (register of producers, in development) · not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "euzatebe.rs",
         "href": "https://www.euzatebe.rs/en/news/waste-management-introducing-extended-producer-responsibility-schemes"
        }
       ]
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
         "t": "SEWA (electrical equipment, largest scheme); ENVIDOM (electrical equipment, mainly categories 1-2); ASEKOL SK (electrical equipment); ELEKTROWIN Slovensko (electrical equipment); 9 in all"
        }
       ]
      ],
      [
       [
        {
         "t": "register: register of producers of reserved products (Ministry of Environment) · not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "sewa.sk",
         "href": "https://www.sewa.sk"
        }
       ]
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
         "t": "ZEOS (electrical and electronic equipment); Interzero (formerly Interseroh) (EEE); Slopak (EEE joint plan); Trigana (EEE joint plan); Recikel (EEE joint plan)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Ministry of Environment register of producers (Evidenca proizvajalcev) · "
        },
        {
         "t": "official list",
         "href": "https://www.gov.si/assets/ministrstva/MOP/Okolje/Odpadki/Podatki/Evidenca-nacrtov-ravnanja-z-OEEO.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "arso.gov.si",
         "href": "https://www.arso.gov.si/varstvo%20okolja/odpadki/poro%c4%8dila%20in%20publikacije/Objava%20OEEO%202024.pdf"
        }
       ]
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
         "t": "Fundación Ecolec (household and professional EEE); Ecotic (EEE); Ecoasimelec (IT and electronics); ERP España (EEE); Fundación Ecolum (lamps); Asociación Ambilamp (lamps)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Registro de Productores de Aparatos Eléctricos y Electrónicos (RII-AEE), MITECO · "
        },
        {
         "t": "official list",
         "href": "https://www.miteco.gob.es/en/calidad-y-evaluacion-ambiental/temas/prevencion-y-gestion-residuos/flujos/responsabilidad-ampliada.html"
        }
       ]
      ],
      [
       [
        {
         "t": "miteco.gob.es",
         "href": "https://www.miteco.gob.es/content/dam/miteco/es/calidad-y-evaluacion-ambiental/sgecocir/raee%27s/objetivos-de-recogida-separada/Resolución%20objetivos%20mínimos%20de%20recogida%20separada%20de%20RAEE%20para%20productores%202026.pdf"
        }
       ]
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
         "t": "El-Kretsen (household and professional EEE, lamps); Recipo (household EEE)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Naturvårdsverket (notify before first sale) · "
        },
        {
         "t": "official list",
         "href": "https://www.naturvardsverket.se/vagledning-och-stod/producentansvar/producentansvar-for-elutrustning/producentansvarsorganisation-for-elutrustning/"
        }
       ]
      ],
      [
       [
        {
         "t": "naturvardsverket.se",
         "href": "https://www.naturvardsverket.se/vagledning-och-stod/producentansvar/producentansvar-for-elutrustning/producentansvarsorganisation-for-elutrustning/"
        }
       ]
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
         "t": "One PRO"
        }
       ]
      ],
      [
       [
        {
         "t": "SENS eRecycling (household appliances, tools, garden and other EEE); Swico Recycling (IT, office, consumer electronics, telecoms); SLRS (Stiftung Licht Recycling Schweiz) (lamps and luminaires)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: VREG take-back rules; advance recycling contribution vRB set by each system"
        }
       ]
      ],
      [
       [
        {
         "t": "erecycling.ch",
         "href": "https://www.erecycling.ch"
        }
       ]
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
         "t": "Mixed"
        }
       ]
      ],
      [
       [
        {
         "t": "Ministry of Environment, Urbanisation and Climate Change (EEE… (producer registration numbers and reporting); Turkiye Cevre Ajansi (TUCA) (may support producers or take over obligations under…)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: EEE information system (Ministry); producer registration number required (Art.…"
        }
       ]
      ],
      [
       [
        {
         "t": "resmigazete.gov.tr",
         "href": "https://www.resmigazete.gov.tr/eskiler/2022/12/20221226-1.htm"
        }
       ]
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
         "t": "Competing PROs"
        }
       ]
      ],
      [
       [
        {
         "t": "ERP UK (all WEEE, household and non-household); Valpak (all WEEE); REPIC (all WEEE); Recolight (lamps and lighting); PV Cycle UK (all WEEE, solar panels); Veolia ES WEEE Compliance Scheme (UK) (all WEEE); 24 in all"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Environment Agency / SEPA / NRW / NIEA producer registers (WEEE public register) · "
        },
        {
         "t": "official list",
         "href": "https://assets.publishing.service.gov.uk/media/6ae20a3039d29f3f9b9b3f53/WEEE_approved_compliance_schemes_public_register.ods"
        }
       ]
      ],
      [
       [
        {
         "t": "assets.publishing.service.gov.uk",
         "href": "https://assets.publishing.service.gov.uk/media/6ae20a3039d29f3f9b9b3f53/WEEE_approved_compliance_schemes_public_register.ods"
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
         "t": "register: Department of Environment (registration under 2021 rules) · not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "ti-bangladesh.org",
         "href": "https://ti-bangladesh.org/upload/files/policy-brief/2026/Policy-Brief-on-e-Waste-Management-152-En.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Cambodia"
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
         "t": "register: Ministry of Environment (permit for own take-back system)"
        }
       ]
      ],
      [
       [
        {
         "t": "data.opendevelopmentcambodia.net",
         "href": "https://data.opendevelopmentcambodia.net/km/dataset/8718dd32-14bb-4ec3-80eb-19e473ab6e62/resource/7970f73d-3c0d-42dd-a010-e72def1303e9/download/prakas_no.-2196__18.03.2025.pdf"
        }
       ]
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
         "t": "State body or fund"
        }
       ]
      ],
      [
       [
        {
         "t": "Central government WEEE treatment special fund (MOF/MEE)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: MEE-listed treatment enterprises"
        }
       ]
      ],
      [
       [
        {
         "t": "szs.mof.gov.cn",
         "href": "https://szs.mof.gov.cn/zt/mlqd_8464/zcgd/202401/t20240118_3926323.htm"
        }
       ]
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
         "t": "CPCB E-Waste EPR portal"
        }
       ]
      ],
      [
       [
        {
         "t": "register: CPCB E-Waste EPR portal (eprewaste.cpcb.gov.in)"
        }
       ]
      ],
      [
       [
        {
         "t": "eprewaste.cpcb.gov.in",
         "href": "https://eprewaste.cpcb.gov.in/assets/PDF/EC-Guidelines-under-E-Waste-Management-Rules-2022-25.08.25.pdf.pdf"
        }
       ]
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
         "t": "No collective route"
        }
       ]
      ],
      [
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
         "t": "setkab.go.id",
         "href": "https://setkab.go.id/inilah-pp-27-2020-tentang-pengelolaan-sampah-spesifik/"
        }
       ]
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
         "t": "Mixed"
        }
       ]
      ],
      [
       [
        {
         "t": "Home appliance maker Group A (Panasonic, Toshiba, Daikin, LG and… (ACs, TVs, fridges/freezers, washers/dryers (HARA)); Home appliance maker Group B (other manufacturers) (ACs, TVs, fridges/freezers, washers/dryers (HARA)); Association for Electric Home Appliances (AEHA) (Home appliance recycling ticket system); JEITA PC recycling programme (PC Recycle mark) (Household PCs and displays)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: No central register; manufacturers designate take-back sites under HARA · "
        },
        {
         "t": "official list",
         "href": "https://www.meti.go.jp/policy/recycle/main/english/law/home.html"
        }
       ]
      ],
      [
       [
        {
         "t": "meti.go.jp",
         "href": "https://www.meti.go.jp/policy/recycle/main/english/law/home.html"
        }
       ]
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
         "t": "Zhasyl Damu JSC (state EPR operator)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Zhasyl Damu JSC · "
        },
        {
         "t": "official list",
         "href": "https://recycle.kz/en"
        }
       ]
      ],
      [
       [
        {
         "t": "recycle.kz",
         "href": "https://recycle.kz/en/press/where-does-recycling-fee-money-go-depth-interview-head-zhasyl-damu"
        }
       ]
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
         "t": "No collective route"
        }
       ]
      ],
      [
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
         "t": "No collective route"
        }
       ]
      ],
      [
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
         "t": "emb.gov.ph",
         "href": "https://www.emb.gov.ph/wp-content/uploads/2018/06/dao-2013-22.pdf"
        }
       ]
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
         "t": "One PRO"
        }
       ]
      ],
      [
       [
        {
         "t": "ALBA E-Waste Smart Recycling Pte Ltd"
        }
       ]
      ],
      [
       [
        {
         "t": "register: NEA (producers register with NEA, free) · "
        },
        {
         "t": "official list",
         "href": "https://www.nea.gov.sg/our-services/waste-management/3r-programmes-and-resources/e-waste-management/extended-producer-responsibility-%28epr%29-system-for-e-waste-management-system"
        }
       ]
      ],
      [
       [
        {
         "t": "nea.gov.sg",
         "href": "https://www.nea.gov.sg/our-services/waste-management/3r-programmes-and-resources/e-waste-management/extended-producer-responsibility-%28epr%29-system-for-e-waste-management-system"
        }
       ]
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
         "t": "E-Soonhwan Governance (formerly Korea E-products Recycling…"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Korea Environment Corporation (KECO) administers EPR charges"
        }
       ]
      ],
      [
       [
        {
         "t": "etnews.com",
         "href": "https://www.etnews.com/20230601000167"
        }
       ]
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
         "t": "No collective route"
        }
       ]
      ],
      [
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
         "t": "Recycling Fund Management Board, Environmental Protection…"
        }
       ]
      ],
      [
       [
        {
         "t": "register: EPA Taiwan fund (bi-monthly fee declaration)"
        }
       ]
      ],
      [
       [
        {
         "t": "rootlaw.com.tw",
         "href": "https://www.rootlaw.com.tw/Attach/L-Doc/A040300061024100-1150805-1000-001.pdf"
        }
       ]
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
         "t": "Vietnam Environment Protection Fund (VEPF)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: National EPR Information System (Ministry of Agriculture and Environment)"
        }
       ]
      ],
      [
       [
        {
         "t": "english.luatvietnam.vn",
         "href": "https://english.luatvietnam.vn/decree-no-110-2026-nd-cp-dated-april-01-2026-of-the-government-detailing-a-number-of-articles-of-the-law-on-environmental-protection-regarding-respo-430991-doc1.html"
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
         "t": "Bahrain"
        }
       ]
      ],
      [
       [
        {
         "t": "No collective route"
        }
       ]
      ],
      [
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
         "t": "Competing PROs"
        }
       ]
      ],
      [
       [
        {
         "t": "M.A.I. (Israel Electronics Recycling Corporation); Ecommunity"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Ministry of Environmental Protection (exemption application for individual… · "
        },
        {
         "t": "official list",
         "href": "https://www.gov.il/en/departments/units/producers_responsibility_law_dept"
        }
       ]
      ],
      [
       [
        {
         "t": "gov.il",
         "href": "https://www.gov.il/en/departments/units/producers_responsibility_law_dept"
        }
       ]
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
         "t": "No collective route"
        }
       ]
      ],
      [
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
         "t": "No collective route"
        }
       ]
      ],
      [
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
         "t": "No collective route"
        }
       ]
      ],
      [
       [
        {
         "t": "MOCCAE-Tadweer EPR pilot"
        }
       ]
      ],
      [
       [
        {
         "t": "register: MoIAT ECAS (RoHS conformity registration only)"
        }
       ]
      ],
      [
       [
        {
         "t": "tadweer.ae",
         "href": "https://www.tadweer.ae/media/moccae-collaborates-with-tadweer-group-to-launch-pilot-project-for-managing-targeted-product-waste"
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
         "t": "Argentina"
        }
       ]
      ],
      [
       [
        {
         "t": "No collective route"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Buenos Aires province registry under OPDS (authority per Decreto 735/2021) · not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "normas.gba.gob.ar",
         "href": "https://normas.gba.gob.ar/ar-b/ley/2011/14321/11491"
        }
       ]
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
         "t": "No collective route"
        }
       ]
      ],
      [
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
         "t": "bahamascustoms.gov.bs",
         "href": "https://www.bahamascustoms.gov.bs/wp-content/uploads/2024/08/Frequently-Imported-Brochure-2024-FINAL.pdf"
        }
       ]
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
         "t": "register: Environment ministry (REP registry under Ley 755 / DS 2954); ministry… · not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "bolivia.vlex.com",
         "href": "https://bolivia.vlex.com/vid/resolucion-n-334-ministerio-1061398178"
        }
       ]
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
         "t": "Competing PROs"
        }
       ]
      ],
      [
       [
        {
         "t": "ABREE (household electronics and appliances); Green Eletron (electronics, small appliances, power tools, batteries)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Environment ministry / SINIR (not confirmed)"
        }
       ]
      ],
      [
       [
        {
         "t": "planalto.gov.br",
         "href": "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/decreto/D10240.htm"
        }
       ]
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
         "t": "Not established"
        }
       ]
      ],
      [
       [
        {
         "t": "TRAEE (Camara de Comercio de Santiago initiative) (EEE and batteries; collective system in formation, not…); Wee Chile (EEE; collective system in formation, not authorized (named…)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Environment ministry REP register (RETC/ventanilla unica)"
        }
       ]
      ],
      [
       [
        {
         "t": "diariooficial.interior.gob.cl",
         "href": "https://www.diariooficial.interior.gob.cl/publicaciones/2026/12/03/44615/01/2911854.pdf"
        }
       ]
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
         "t": "; 9 in all"
        }
       ]
      ],
      [
       [
        {
         "t": "register: ANLA (approves individual and collective systems) · "
        },
        {
         "t": "official list",
         "href": "https://www.anla.gov.co/tramites-y-servicios/permisos-tramites-ambientales/raee-electricos-y-electronicos"
        }
       ]
      ],
      [
       [
        {
         "t": "quimicos.minambiente.gov.co",
         "href": "https://quimicos.minambiente.gov.co/wp-content/uploads/2026/07/3.-ANLA__Sistemas-de-Recoleccion-y-Gestion-de-RAEE-de-consumo-masivo-1.pdf"
        }
       ]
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
         "t": "register: Ministerio de Salud (registry of unidades de cumplimiento; reportedly moving… · not yet confirmed from an official source"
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
         "t": "Dominican Republic"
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
         "t": "register: Ministerio de Medio Ambiente y Recursos Naturales · not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "industriasrd.micm.gob.do",
         "href": "https://industriasrd.micm.gob.do/wp-content/uploads/2024/05/Conf-002-REP-y-ley-225-20.pdf"
        }
       ]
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
         "t": "register: Environment ministry (SUIA platform): approves programa de gestion integral…"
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
         "t": "Honduras"
        }
       ]
      ],
      [
       [
        {
         "t": "No collective route"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "register: SERNA / CESCCO oversees e-waste · not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "serna.gob.hn",
         "href": "https://serna.gob.hn/wp-content/uploads/2024/11/ESTRATEGIA-NACIONAL-SOBRE-GESTION-DE-RAEEE.pdf"
        }
       ]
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
         "t": "Competing PROs"
        }
       ]
      ],
      [
       [
        {
         "t": "; 9 in all"
        }
       ]
      ],
      [
       [
        {
         "t": "register: MINAM (approves RAEE management plans, PMRAEE); OEFA supervises · "
        },
        {
         "t": "official list",
         "href": "https://www.gob.pe/institucion/minam/informes-publicaciones/1503643-regimen-especial-de-gestion-y-manejo-de-residuos-de-aparatos-electricos-y-electronicos"
        }
       ]
      ],
      [
       [
        {
         "t": "gob.pe",
         "href": "https://www.gob.pe/institucion/minam/informes-publicaciones/1503643-regimen-especial-de-gestion-y-manejo-de-residuos-de-aparatos-electricos-y-electronicos"
        }
       ]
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
         "t": "Competing PROs"
        }
       ]
      ],
      [
       [
        {
         "t": "Circuito Circular; Plan GAIA (CUIMOI); Consorcio SIGRAEE; Plan GIRA (CIEMSA)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: DINACEA registry via VUCE (RAEE-MA procedure) · "
        },
        {
         "t": "official list",
         "href": "https://www.gub.uy/ministerio-ambiente/politicas-y-gestion/preguntas-frecuentes-raee"
        }
       ]
      ],
      [
       [
        {
         "t": "gub.uy",
         "href": "https://www.gub.uy/ministerio-ambiente/politicas-y-gestion/preguntas-frecuentes-raee"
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
         "t": "register: National register kept by environment ministry (MINEPDED) · not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "pseau.org",
         "href": "https://www.pseau.org/outils/ouvrages/minepded_arrete_conjoint_n_005_minepded_mincommerce_du_24_octobre_2012_fixant_les_conditions_specifiques_de_gestion_des_equipements_electriques_et_electroniques_ainsi_que_l_elimination_des_dechets_issus_de_ces_equipements_2012.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Côte d'Ivoire"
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
         "t": "SGS Renovo eco-levy certificate programme (state-appointed)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: DEEE register under Decree 2017-217 · not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/IVC187371.pdf"
        }
       ]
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
         "t": "register: Environment Protection Authority (EPA) registers collection centres · not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "dfp.gov.et",
         "href": "https://dfp.gov.et/sites/default/files/images/resource/E-waste%20Managment%20Plan%29__Final_published_23.pdf"
        }
       ]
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
         "t": "State body or fund"
        }
       ]
      ],
      [
       [
        {
         "t": "Electrical and Electronic Waste Management Fund (EPA Ghana)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: EPA Ghana (permits)"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/gha232276.pdf"
        }
       ]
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
         "t": "One PRO"
        }
       ]
      ],
      [
       [
        {
         "t": "E-Waste Producer Responsibility Organisation of Kenya (EPROK)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: NEMA EPR producer registration portal · not yet confirmed from an official source"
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
         "t": "Nigeria"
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
         "t": "E-waste Producer Responsibility Organisation Nigeria (EPRON)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: NESREA (registration alongside the PRO)"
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
         "t": "Rwanda"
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
         "t": "Planned single PRO (Private Sector Federation)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: RICA/RRA import registration (planned) · not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "rura.rw",
         "href": "https://www.rura.rw/fileadmin/Documents/ICT/Laws/Draft_regulation_for_the_management_of_waste_from_electrical_and_electronic_equipment_.pdf"
        }
       ]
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
         "t": "eWASA (EPR Waste Association of South Africa) (EEE, lighting, portable batteries, paper and packaging); Circular Energy (EEE (published fee R2.70/kg large, R2.16 medium, R1.89…)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: DFFE via SAWIC (producer and PRO registration)"
        }
       ]
      ],
      [
       [
        {
         "t": "ewasa.org",
         "href": "https://ewasa.org/epr"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Tanzania"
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
         "t": "register: NEMC / Vice President's Office (Environment) · not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/tan215574.pdf"
        }
       ]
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
         "t": "register: NEMA Uganda · not yet confirmed from an official source"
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
         "t": "No collective route"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "register: ZEMA (producer registration and permit) · not yet confirmed from an official source"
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
         "t": "Competing PROs"
        }
       ]
      ],
      [
       [
        {
         "t": "ANZRP (Australia and New Zealand Recycling Platform); Ecycle Solutions"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Liable parties are registered with the National EPA / DCCEEW under the NTCRS · "
        },
        {
         "t": "official list",
         "href": "https://www.nationalepa.gov.au/node/269"
        },
        {
         "t": " · not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "nationalepa.gov.au",
         "href": "https://www.nationalepa.gov.au/node/269"
        }
       ]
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
         "t": "official list",
         "href": "https://www.epa.nsw.gov.au/Your-environment/Recycling-and-reuse/warr-strategy/product-stewardship-schemes/batteries"
        }
       ]
      ],
      [
       [
        {
         "t": "epa.nsw.gov.au",
         "href": "https://www.epa.nsw.gov.au/Your-environment/Recycling-and-reuse/warr-strategy/product-stewardship-schemes/batteries"
        }
       ]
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
         "t": "No collective route"
        }
       ]
      ],
      [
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
         "t": "gazette.govt.nz",
         "href": "https://gazette.govt.nz/notice/id/2020-go3343"
        }
       ]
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
         "t": "No collective route"
        }
       ]
      ],
      [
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
         "href": "https://www.nationalepa.gov.au/node/269"
        }
       ]
      ],
      [
       [
        {
         "t": "nationalepa.gov.au",
         "href": "https://www.nationalepa.gov.au/node/269"
        }
       ]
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
         "t": "No collective route"
        }
       ]
      ],
      [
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
         "href": "https://www.nationalepa.gov.au/node/269"
        }
       ]
      ],
      [
       [
        {
         "t": "nationalepa.gov.au",
         "href": "https://www.nationalepa.gov.au/node/269"
        }
       ]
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
         "t": "No collective route"
        }
       ]
      ],
      [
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
         "href": "https://www.nationalepa.gov.au/node/269"
        }
       ]
      ],
      [
       [
        {
         "t": "nationalepa.gov.au",
         "href": "https://www.nationalepa.gov.au/node/269"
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
   "text": "What must happen at end of life"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "The third part of each regime: what must happen to products once collected. \"Who may treat it\" says whether recyclers need a third-party certification (R2, e-Stewards, WEEELABEX or the EN 50625 standards), a government license or only registration. \"Export\" says whether collected e-waste may leave the country. Targets are as the law sets them. EU members apply the directive's baseline (first table) and their rows show what they add."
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
         "t": "Who may treat it"
        }
       ]
      ],
      [
       [
        {
         "t": "Export"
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
         "t": "Reporting"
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
         "t": "Licensed recyclers: Treatment other than preparing for re-use, recovery or recycling must include removal of all fluids and…; treatment: Annex VII selective treatment + Annex VIII site requirements; EN…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Treatment outside the Member State or Union must comply with Regulation (EC) 1013/2006 and…"
        }
       ]
      ],
      [
       [
        {
         "t": "collection: 65% of average weight of EEE placed on market in preceding 3 years, or 85%…; recovery: 85% (cat 1,4), 80% (cat 2), 75% (cat 5,6) recovered (WEEE by category (Annex V…; recycling: 80% prepared for re-use and recycled (cat 1,4), 70% (cat 2), 55% (cat 5,6);…"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "Art. 16: Member States collect annual data on EEE placed on market and WEEE collected,…"
        }
       ]
      ],
      [
       [
        {
         "t": "eur-lex.europa.eu",
         "href": "https://eur-lex.europa.eu/eli/dir/2012/19/oj/eng"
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
         "t": "Who may treat it"
        }
       ]
      ],
      [
       [
        {
         "t": "Export"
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
         "t": "Reporting"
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
         "t": "Licensed recyclers: Recyclers and collectors must be approved by CalRecycle to receive recovery and recycling payments; DTSC…; treatment: CalRecycle regulations (14 CCR ch. 8.5); DTSC universal-waste rules…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Export of covered electronic waste or devices for recycling or disposal requires 60 days prior…"
        }
       ]
      ],
      [
       [
        {
         "t": "recycling: CalRecycle sets annual statewide recycling goals for covered electronic…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "CalRecycle approved participants report amounts collected and recycled; payment schedule…"
        }
       ]
      ],
      [
       [
        {
         "t": "cdtfa.ca.gov",
         "href": "https://cdtfa.ca.gov/lawguides/vol4/cewrf/cewrf-ch8-5-all.html"
        }
       ]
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
         "t": "No requirement found"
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "colorado.public.law",
         "href": "https://colorado.public.law/statutes/crs_25-17-303"
        }
       ]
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
         "t": "Licensed recyclers: Covered electronic recyclers must be approved by DEEP (22a-629(6), 22a-638); all collectors, transporters…; treatment: EPA Plug-In To eCycling Guidelines for Materials Management"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Covered devices may not be exported for disposal in a manner that poses a significant risk to…"
        }
       ]
      ],
      [
       [
        {
         "t": "collection: statewide per-capita collection and recycling goals set in a plan reviewed…"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "Recyclers keep a written log of brand and weight of each CED to attribute to…"
        }
       ]
      ],
      [
       [
        {
         "t": "cga.ct.gov",
         "href": "https://www.cga.ct.gov/current/pub/chap_446n.htm"
        }
       ]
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
         "t": "Certified recyclers: Manufacturer registration must include a signed statement that vendors who recycle or reuse collected…; treatment: Manufacturers certify handling complies with local, state, federal…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Manufacturer must certify collection, handling and recycling comply with international laws…"
        }
       ]
      ],
      [
       [
        {
         "t": "diversion: District shall strive to divert at least 80% of covered electronic equipment…"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill and incineration"
        }
       ]
      ],
      [
       [
        {
         "t": "Per-capita collection data used when Mayor reviews representative organization plans…"
        }
       ]
      ],
      [
       [
        {
         "t": "code.dccouncil.gov",
         "href": "https://code.dccouncil.gov/us/dc/council/code/sections/8-1041.03"
        }
       ]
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
         "t": "No requirement found; treatment: Electronics Recycling Operating Practices (ISRI) adopted as binding…"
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
         "t": "data.capitol.hawaii.gov",
         "href": "https://data.capitol.hawaii.gov/hrscurrent/Vol06_Ch0321-0344/HRS0339D/HRS_0339D-0026.htm"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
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
         "t": "Registered recyclers: Recyclers must register annually with Illinois EPA and certify compliance (415 ILCS 151/1-40(d)): legal…"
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
         "t": "transport: Each recycler must transport at least 75% of the weight of CEDs present at…"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill and incineration"
        }
       ]
      ],
      [
       [
        {
         "t": "Recyclers keep downstream contracts/receipts and report to the Agency; manufacturers…"
        }
       ]
      ],
      [
       [
        {
         "t": "ilga.gov",
         "href": "https://ilga.gov/Documents/legislation/ilcs/documents/041501510K1-40.htm"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Indiana"
        }
       ]
      ],
      [
       [
        {
         "t": "Registered recyclers: All recyclers recycling e-waste must register annually with Indiana E-Cycle (IDEM) and file an annual report…"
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
         "t": "recycling: Manufacturers must recycle at least 60% of the weight of video display…"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill and incineration"
        }
       ]
      ],
      [
       [
        {
         "t": "Collectors and recyclers submit annual registration/report through IDEM Re-TRAC."
        }
       ]
      ],
      [
       [
        {
         "t": "in.gov",
         "href": "https://www.in.gov/idem/recycle/indiana-e-cycle/"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Kansas"
        }
       ]
      ],
      [
       [
        {
         "t": "No requirement found"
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
         "t": "kssos.org",
         "href": "https://kssos.org/publications/sessionlaws/2026/Chapter-99-HB-2700.html"
        }
       ]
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
         "t": "No requirement found; treatment: Recycling and dismantling facilities must meet DEP guidelines (sworn…"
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
         "t": "Consolidators log weight by device type monthly and file an annual accounting by March 1…"
        }
       ]
      ],
      [
       [
        {
         "t": "legislature.maine.gov",
         "href": "https://legislature.maine.gov/statutes/38/title38sec1610.html"
        }
       ]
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
         "t": "No requirement found"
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
         "t": "9-1728(a): manufacturers with a takeback program report annually the devices received…"
        }
       ]
      ],
      [
       [
        {
         "t": "mgaleg.maryland.gov",
         "href": "https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=gen&section=9-1728&enactments=false"
        }
       ]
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
         "t": "No requirement found"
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill and incineration"
        }
       ]
      ],
      [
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
         "t": "Michigan"
        }
       ]
      ],
      [
       [
        {
         "t": "Registered recyclers: Recyclers register annually with EGLE and certify they substantially meet MCL 324.17315 (17317). Must keep a…; treatment: EPA Plug-in To eCycling Guidelines; ISRI Electronics Recycling…"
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
         "t": "Recyclers report total weight recycled each fiscal year and keep records identifying all…"
        }
       ]
      ],
      [
       [
        {
         "t": "legislature.mi.gov",
         "href": "https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-324-17319"
        }
       ]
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
         "t": "Certified recyclers: Manufacturers may only count devices recycled by a registered recycler certified by an ANSI-ASQ National…"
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
         "t": "collection: Statewide recycling goal published each May 1, set in weight from prior…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Recyclers provide an annual report to each registered collector; manufacturers keep…"
        }
       ]
      ],
      [
       [
        {
         "t": "revisor.mn.gov",
         "href": "https://www.revisor.mn.gov/statutes/cite/115A.1318"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Missouri"
        }
       ]
      ],
      [
       [
        {
         "t": "No requirement found; treatment: Mandatory ISRI Electronics Recycling Operating Practices (Apr 25…"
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
         "t": "Manufacturers report weight collected, recycled and reused each Jan 31 with…"
        }
       ]
      ],
      [
       [
        {
         "t": "revisor.mo.gov",
         "href": "https://revisor.mo.gov/main/OneSection.aspx?section=260.1089"
        }
       ]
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
         "t": "No requirement found"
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill and incineration"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "gc.nh.gov",
         "href": "https://gc.nh.gov/rsa/html/X/149-M/149-M-27.htm"
        }
       ]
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
         "t": "Certified recyclers: Only registered recyclers holding R2 or e-Stewards certification and named in an approved manufacturer…; treatment: Management in compliance with state universal waste rules (Class D)…"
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
         "t": "collection: Manufacturers collect and recycle their market share by weight each program…"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "Authorized recyclers report twice a year (Feb 1 and Aug 1) on sources, device types,…"
        }
       ]
      ],
      [
       [
        {
         "t": "pub.njleg.gov",
         "href": "https://pub.njleg.gov/bills/2016/PL16/87_.HTM"
        }
       ]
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
         "t": "Registered recyclers: Recycling facilities register once with DEC ($250) at least 90 days before receiving e-waste, post financial…"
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill and incineration"
        }
       ]
      ],
      [
       [
        {
         "t": "Facilities track date, weight, type, origin and destination of all e-waste in and out,…"
        }
       ]
      ],
      [
       [
        {
         "t": "dec.ny.gov",
         "href": "https://dec.ny.gov/environmental-protection/recycling-composting/electronic-waste-recycling/facility-requirements"
        }
       ]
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
         "t": "No requirement found; treatment: Television manufacturers must do and document due diligence on…"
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
         "t": "collection: Each television manufacturer recycles its market share by weight…"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill and incineration"
        }
       ]
      ],
      [
       [
        {
         "t": "Manufacturers report annually; no recycler reporting found."
        }
       ]
      ],
      [
       [
        {
         "t": "ncleg.gov",
         "href": "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_130A/GS_130A-309.137.html"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Oklahoma"
        }
       ]
      ],
      [
       [
        {
         "t": "No requirement found"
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
         "t": "— (not yet confirmed from an official source)"
        }
       ]
      ],
      [
       [
        {
         "t": "oklahoma.gov",
         "href": "https://oklahoma.gov/deq/divisions/land-protection/sust-materials-management/recycling/electronics-recycling/ocera.html"
        }
       ]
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
         "t": "No requirement found; treatment: Environmentally sound management standards set by EQC rule (OAR 340…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Under older DEQ standards, exporters must comply with all laws of transit and recipient countries;…"
        }
       ]
      ],
      [
       [
        {
         "t": "collection: Network of collection sites so that 95% of residents are within 15 miles of…"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill and incineration"
        }
       ]
      ],
      [
       [
        {
         "t": "PRO plans list all processors; records kept 3 years; DEQ approves annual reports."
        }
       ]
      ],
      [
       [
        {
         "t": "olis.oregonlegislature.gov",
         "href": "https://olis.oregonlegislature.gov/liz/2023R1/Downloads/MeasureDocument/HB3220/Enrolled"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Pennsylvania"
        }
       ]
      ],
      [
       [
        {
         "t": "Certified recyclers: Entities must demonstrate to DEP that the recycling facility has achieved and maintained third-party…; treatment: Environmentally sound management requirements (Act 108 s.505)"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Covered devices may not be exported for disposal in a manner that poses a significant risk to…"
        }
       ]
      ],
      [
       [
        {
         "t": "collection: each manufacturer must collect, transport and recycle its market share in…"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "Manufacturers report; plans name recyclers used."
        }
       ]
      ],
      [
       [
        {
         "t": "palegis.us",
         "href": "https://www.palegis.us/statutes/unconsolidated/law-information/view-statute?txtType=PDF&SessYr=2010&ActNum=0108.&SessInd=0"
        }
       ]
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
         "t": "Registered recyclers: 23-24.10-10.1(b): from 31 July 2010 no person may recycle covered electronic devices without registering…; treatment: Environmentally sound management practices, to be defined by DEM…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: 23-24.10-12(i): DEM must adopt environmentally sound recycling rules; collectors, transporters and…"
        }
       ]
      ],
      [
       [
        {
         "t": "collection: Manufacturers must meet 90% of their assigned share by weight each calendar…"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "Manufacturers file quarterly progress reports (30 Apr, 31 Jul, 31 Oct) and a final…"
        }
       ]
      ],
      [
       [
        {
         "t": "webserver.rilegislature.gov",
         "href": "https://webserver.rilegislature.gov/Statutes/TITLE23/23-24.10/23-24.10-10.1.htm"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "South Carolina"
        }
       ]
      ],
      [
       [
        {
         "t": "Certified recyclers: Recoverers (recyclers) must achieve and maintain third-party accredited certification, e.g. R2 or…"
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
         "t": "transport: Recoverers must transport at least 75% of the weight of covered devices…"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "Recoverers keep on-site records for inspection and apply due-diligence principles when…"
        }
       ]
      ],
      [
       [
        {
         "t": "scstatehouse.gov",
         "href": "https://www.scstatehouse.gov/code/t48c060.php"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Texas"
        }
       ]
      ],
      [
       [
        {
         "t": "Registered recyclers: Television recyclers must register with TCEQ, certify compliance with the adopted ISRI standard, and renew…; treatment: Electronics Recycling Operating Practices (ISRI, 2006) or comparable…"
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
         "t": "recycling: Manufacturers must recycle their market share in weight of televisions…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Manufacturers report weights collected, recycled and reused each Jan 31 (361.955(h));…"
        }
       ]
      ],
      [
       [
        {
         "t": "capitol.texas.gov",
         "href": "https://capitol.texas.gov/tlodocs/82R/billtext/html/SB00329F.htm"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Utah"
        }
       ]
      ],
      [
       [
        {
         "t": "No requirement found"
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
         "t": "19-6-1203: manufacturers (individually or through a group or trade organization) report…"
        }
       ]
      ],
      [
       [
        {
         "t": "le.utah.gov",
         "href": "https://le.utah.gov/xcode/Title19/Chapter6/C19-6-S1203_2025050720250507.html"
        }
       ]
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
         "t": "Registered recyclers: Electronics recyclers, collectors and transporters register with ANR (valid up to 5 years) and certify…; treatment: State guidelines for environmentally sound management of consumer…"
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
         "t": "collection: Statewide recycling goal: 5.5 lb per person (2011-12), 6.0 lb (2012-13),…"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "Recyclers report type and total weight recycled by program year; transporters not…"
        }
       ]
      ],
      [
       [
        {
         "t": "legislature.vermont.gov",
         "href": "https://legislature.vermont.gov/statutes/section/10/166/07557"
        }
       ]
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
         "t": "No requirement found; treatment: Computer equipment must be recycled or reused in compliance with…"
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
         "t": "Manufacturers report weight collected, recycled and reused each year with documentation…"
        }
       ]
      ],
      [
       [
        {
         "t": "law.lis.virginia.gov",
         "href": "https://law.lis.virginia.gov/vacode/title10.1/chapter14/section10.1-1425.38/"
        }
       ]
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
         "t": "Registered recyclers: Collectors, transporters and processors register annually with Ecology; processors used in plans must meet…; treatment: WAC 173-900-650 minimum performance standards for direct processors…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Processors that export must comply with the laws of all transit and recipient countries (WAC…"
        }
       ]
      ],
      [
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
         "t": "Ecology keeps the names and addresses of processors used; plans document processor…"
        }
       ]
      ],
      [
       [
        {
         "t": "app.leg.wa.gov",
         "href": "https://app.leg.wa.gov/RCW/default.aspx?cite=70A.500.250"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "West Virginia"
        }
       ]
      ],
      [
       [
        {
         "t": "No requirement found"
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "Manufacturers report weight received and number recycled, refurbished and reused."
        }
       ]
      ],
      [
       [
        {
         "t": "code.wvlegislature.gov",
         "href": "https://code.wvlegislature.gov/22-15A-22/"
        }
       ]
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
         "t": "Registered recyclers: Registered recyclers (287.17(8)): certify compliance with operating requirements, keep financial assurance…; treatment: Recyclers must follow federal rules on storage, transport,…"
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
         "t": "collection: Each manufacturer has a target recycling weight based on its share of pounds…"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill and incineration"
        }
       ]
      ],
      [
       [
        {
         "t": "Recyclers report weight received per manufacturer (by 1st day of 2nd month, and…"
        }
       ]
      ],
      [
       [
        {
         "t": "docs.legis.wisconsin.gov",
         "href": "https://docs.legis.wisconsin.gov/statutes/statutes/287/ii/17"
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
         "t": "Who may treat it"
        }
       ]
      ],
      [
       [
        {
         "t": "Export"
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
         "t": "Reporting"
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
         "t": "Registered recyclers: ARMA says electronics go to ARMA-approved registered electronics processors, which are private companies…"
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
         "t": "Processors report to ARMA; incentive program excludes unapproved downstream processors (not yet confirmed from an official source)"
        }
       ]
      ],
      [
       [
        {
         "t": "albertarecycling.ca",
         "href": "https://www.albertarecycling.ca/programs/electronics/"
        }
       ]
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
         "t": "Certified recyclers: EPRA contractually requires primary and downstream recyclers to meet the Electronics Recycling Standard…"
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
         "t": "recovery: Reg s.5(1): plan must achieve a 75% recovery rate or another rate set by the…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Annual report by 30 April and quarterly collection data (Recycling Regulation s.14);…"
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
         "t": "No requirement found"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: SOR/2021-25: exports of circuit boards, display devices and equipment containing them need a…"
        }
       ]
      ],
      [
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
         "t": "Permit and movement documents under the cross-border regulations"
        }
       ]
      ],
      [
       [
        {
         "t": "canada.ca",
         "href": "https://www.canada.ca/en/environment-climate-change/services/managing-reducing-waste/cross-border-regulations/cross-border.html"
        }
       ]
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
         "t": "Certified recyclers: Program requirement, not statute. EPRA contractually requires all recyclers to meet the Electronics…"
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
         "t": "MR 17/2010 s.16: operator files an annual report on the program with the minister. Plan…"
        }
       ]
      ],
      [
       [
        {
         "t": "gov.mb.ca",
         "href": "https://www.gov.mb.ca/sd/wastewise/pdf/plans/epra_paln.pdf"
        }
       ]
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
         "t": "No requirement found"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Import and export of RAEE needs SEMARNAT (DGGIMAR) authorization (procedure SEMARNAT-07-029) with…"
        }
       ]
      ],
      [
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
         "t": "NOM-161 s.10.3: plans are filed with the state authority and, for national or regional…"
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
         "t": "New Brunswick"
        }
       ]
      ],
      [
       [
        {
         "t": "Certified recyclers: Program requirement, not statute. EPRA NB's approved plan (October 2025) says EPRA NB contractually requires…"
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
         "t": "Reg s.50.42: annual report to the Board on tonnes reused, recycled, recovered for…"
        }
       ]
      ],
      [
       [
        {
         "t": "recyclemy-assets.com",
         "href": "https://www.recyclemy-assets.com/1768421701-epra-new-brunswick-program-plan-program-october-30-2025.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Newfoundland and Labrador"
        }
       ]
      ],
      [
       [
        {
         "t": "Certified recyclers: Program requirement, not statute. EPRA's approved NL plan (2024-2028, amended 2026) commits that end-of-life…"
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
         "t": "Reg s.31.28: annual report within 90 days of fiscal year end on e-waste collected by…"
        }
       ]
      ],
      [
       [
        {
         "t": "assembly.nl.ca",
         "href": "https://assembly.nl.ca/Legislation/sr/regulations/rc030059.htm"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Northwest Territories"
        }
       ]
      ],
      [
       [
        {
         "t": "No requirement found"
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
         "href": "https://faolex.fao.org/docs/pdf/nwt154481.pdf"
        }
       ]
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
         "t": "Certified recyclers: Program requirement, not statute. The approved Nova Scotia plan (2019, ACES/EPSC, now run by EPRA) says…"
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill and incineration"
        }
       ]
      ],
      [
       [
        {
         "t": "Solid Waste-Resource Management Regs s.18O(1): brand owners report total electronic…"
        }
       ]
      ],
      [
       [
        {
         "t": "novascotia.ca",
         "href": "https://novascotia.ca/just/regulations/regs/envsolid.htm"
        }
       ]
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
         "t": "Registered recyclers: O. Reg. 522/20 s.22: EEE processors, haulers and refurbishers must register with RPRA. s.17(4): processors…; treatment: EEE Processing and Refurbishing Procedure (RPRA)"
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
         "t": "management: 70% of the 3-year average supply weight (65% in 2024, 60% in 2023, 55% in…; management: 50% from 2027 (30% 2023-25, 40% 2026) (lighting); processor efficiency: Recycling efficiency rate at least 80% for processors (ITT/AV)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Producers and PROs report to RPRA; processors file annual reports (s.28); independent…"
        }
       ]
      ],
      [
       [
        {
         "t": "ontario.ca",
         "href": "https://www.ontario.ca/laws/regulation/200522"
        }
       ]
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
         "t": "Certified recyclers: Program requirement, not statute. EPRA's approved PEI program plan (June 2025) says EPRA contractually…"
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
         "t": "Annual report to the province by EPRA; processors audited under RQP"
        }
       ]
      ],
      [
       [
        {
         "t": "recyclemy-assets.com",
         "href": "https://www.recyclemy-assets.com/1761596923-epra_program_plan_prince_edward_island_june2025.pdf"
        }
       ]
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
         "t": "Licensed recyclers: Regulation (RRVPE, Q-2 r.40.1) art. 5(2)-(4): the program must ensure recovered products are handled by the…"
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
         "t": "recovery: 65% of the weight placed on the market, reached by 2020 (40% in 2015, +5…; recovery: 65% reached by 2023 (25% in 2015, +5 a year) (phones, cameras, GPS)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Annual program report with traceability to final destination; environmental verification…"
        }
       ]
      ],
      [
       [
        {
         "t": "environnement.gouv.qc.ca",
         "href": "https://www.environnement.gouv.qc.ca/matieres/reglement/recup-valor-entrepr/guide-application.pdf"
        }
       ]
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
         "t": "Certified recyclers: Program requirement, not statute. EPRA's approved Saskatchewan plan (June 2018) says recyclers must meet the…"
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
         "t": "Annual report to the province by EPRA; processors audited under RQP"
        }
       ]
      ],
      [
       [
        {
         "t": "recyclemy-assets.com",
         "href": "https://www.recyclemy-assets.com/2018/07/2018-06-20-Approved-SK-PSP.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Yukon"
        }
       ]
      ],
      [
       [
        {
         "t": "No requirement found"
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
         "t": "— (not yet confirmed from an official source)"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/yu134406.pdf"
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
         "t": "Who may treat it"
        }
       ]
      ],
      [
       [
        {
         "t": "Export"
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
         "t": "Reporting"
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
         "t": "Licensed recyclers: Treatment under a waste permit to the state of the art (Stand der Technik) and the…; treatment: State of the art + Abfallbehandlungspflichtenverordnung (BGBl. II…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Exports count toward Annex 3 targets only if the producer shows para. 11(1) treatment and EU…"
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
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "Treaters/exporters report to the national authority or register as required by Directive…"
        }
       ]
      ],
      [
       [
        {
         "t": "ris.bka.gv.at",
         "href": "https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20004052"
        }
       ]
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
         "t": "Licensed recyclers: Waste permit under regional rules (Flanders VLAREMA, Wallonia, Brussels). Commission lists BE among states…; treatment: Regional minimum treatment requirements beyond Directive; EN 50625…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted (EU rule)"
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
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "Treaters/exporters report to the national authority or register as required by Directive…"
        }
       ]
      ],
      [
       [
        {
         "t": "content.euissuetracker.com",
         "href": "https://content.euissuetracker.com/wp-content/uploads/sites/2/2025/07/02-JULY-25_EC-Staff-working-document-evaluation-of-the-Directive-201219EU-on-waste-electrical-and-electronic-equipment-WEEE.pdf"
        }
       ]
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
         "t": "Licensed recyclers: Art. 9(7): recovery and disposal of waste equipment only by entities holding a waste-management permit; the…; treatment: Pre-treatment per Annex 3 to the rulebook (removal of hazardous…"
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
         "t": "collection: 5% / 10% / 15% / 20% / 25% of weight of equipment placed on the FBiH market,…; recovery: 80% recovered / 75% re-use+recycled (classes 1,10); 75/65 (3,4); 70/50…; recycling: 80% re-use and recycling of components/materials (gas-discharge lamps)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Art. 9(9)-(10): system operator files a five-year plan with the ministry and keeps…"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/bih149213.pdf"
        }
       ]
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
         "t": "Licensed recyclers: Waste-management permit under the national WEEE rules implementing Directive 2012/19/EU Art. 8; no national…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted (EU rule)"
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
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "Treaters/exporters report to the national authority or register as required by Directive…"
        }
       ]
      ],
      [
       [
        {
         "t": "moew.government.bg",
         "href": "https://www.moew.government.bg/"
        }
       ]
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
         "t": "Licensed recyclers: Treatment only by an operator under contract with the Fund (FZOEU) holding a waste permit for recovery…; treatment: Annex 8 minimum treatment (all liquids removed, selective treatment)…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: WEEE collected in Croatia must be recovered in Croatia if capacity exists (Art. 30(6));…"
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
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "Treaters/exporters report to the national authority or register as required by Directive…"
        }
       ]
      ],
      [
       [
        {
         "t": "narodne-novine.nn.hr",
         "href": "https://narodne-novine.nn.hr/clanci/sluzbeni/full/2023_10_124_1717.html"
        }
       ]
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
         "t": "Licensed recyclers: Waste-management permit under the national WEEE rules implementing Directive 2012/19/EU Art. 8; no national…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted (EU rule)"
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
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "Treaters/exporters report to the national authority or register as required by Directive…"
        }
       ]
      ],
      [
       [
        {
         "t": "cylaw.org",
         "href": "https://www.cylaw.org/KDP/data/2015_1_73.pdf"
        }
       ]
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
         "t": "Certified recyclers: Processor must hold a waste permit and have compliance with the technical requirements and selected national…; treatment: EN 50625 series via national technical standards, accredited…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: WEEE exported outside the EU counts toward recovery targets only if processing met conditions…"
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
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "Treaters/exporters report to the national authority or register as required by Directive…"
        }
       ]
      ],
      [
       [
        {
         "t": "zakonyprolidi.cz",
         "href": "https://www.zakonyprolidi.cz/cs/2020-542"
        }
       ]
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
         "t": "Licensed recyclers: Waste-management permit under the national WEEE rules implementing Directive 2012/19/EU Art. 8; no national…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted (EU rule)"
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
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "Treaters/exporters report to the national authority or register as required by Directive…"
        }
       ]
      ],
      [
       [
        {
         "t": "retsinformation.dk",
         "href": "https://www.retsinformation.dk/eli/lta/2025/942"
        }
       ]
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
         "t": "Licensed recyclers: Waste-management permit under the national WEEE rules implementing Directive 2012/19/EU Art. 8; no national…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted (EU rule)"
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
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "Treaters/exporters report to the national authority or register as required by Directive…"
        }
       ]
      ],
      [
       [
        {
         "t": "riigiteataja.ee",
         "href": "https://www.riigiteataja.ee/akt/113032019103"
        }
       ]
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
         "t": "Licensed recyclers: Waste-management permit under the national WEEE rules implementing Directive 2012/19/EU Art. 8; no national…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted (EU rule)"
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
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "Treaters/exporters report to the national authority or register as required by Directive…"
        }
       ]
      ],
      [
       [
        {
         "t": "finlex.fi",
         "href": "https://www.finlex.fi/fi/lainsaadanto/saadoskokoelma/2026/188"
        }
       ]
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
         "t": "Certified recyclers: Treatment to the EN 50625 standards is a legal requirement (European Commission WEEE evaluation, Annex III…; treatment: EN 50625 series, obligatory by law"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted (EU rule)"
        }
       ]
      ],
      [
       [
        {
         "t": "EU baseline; recovery: min % recovered by category: 95% heat exchange, 80% screens, 88% large, 85%…; recycling: min % recycled + prepared for re-use: 80% heat exchange, 70% screens, 87%…; reuse: 2% of mass of used EEE put on the market the previous year must be re-used or…"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "Eco-organismes report annually by category on recovery, recycling and re-use per…"
        }
       ]
      ],
      [
       [
        {
         "t": "ecologie.gouv.fr",
         "href": "https://www.ecologie.gouv.fr/sites/default/files/documents/20251002%20cahier%20des%20charges%20des%20EO%20EEE%20consolid%C3%A9.pdf"
        }
       ]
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
         "t": "Licensed recyclers: Treatment requires a waste-management permit under national law implementing Directive 2012/19/EU Art. 8 and…"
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
         "t": "Treaters/exporters report to the national authority or register as required by Directive… (not yet confirmed from an official source)"
        }
       ]
      ],
      [
       [
        {
         "t": "matsne.gov.ge",
         "href": "https://matsne.gov.ge/ka/document/view/4877952/4"
        }
       ]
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
         "t": "Certified recyclers: First treatment of WEEE may be done only by certified first-treatment plants (ElektroG §21(1)); plant…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Treatment abroad allowed if export is proper under Reg. 1013/2006, 1418/2007 and the…"
        }
       ]
      ],
      [
       [
        {
         "t": "EU baseline; collection: 65% of EEE placed on market (Directive rate)"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "§22(3)-(4): first-treatment operators keep mass records for WEEE, components, materials…"
        }
       ]
      ],
      [
       [
        {
         "t": "gesetze-im-internet.de",
         "href": "https://www.gesetze-im-internet.de/elektrog_2015/__20.html"
        }
       ]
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
         "t": "Licensed recyclers: Waste-management permit under the national WEEE rules implementing Directive 2012/19/EU Art. 8; no national…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted (EU rule)"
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
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "Treaters/exporters report to the national authority or register as required by Directive…"
        }
       ]
      ],
      [
       [
        {
         "t": "e-nomothesia.gr",
         "href": "https://www.e-nomothesia.gr/"
        }
       ]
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
         "t": "Licensed recyclers: Treatment requires a waste-management permit under national law implementing Directive 2012/19/EU Art. 8 and…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted (EU rule)"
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
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "Treaters/exporters report to the national authority or register as required by Directive… (not yet confirmed from an official source)"
        }
       ]
      ],
      [
       [
        {
         "t": "njt.jog.gov.hu",
         "href": "https://njt.jog.gov.hu/jogszabaly/2023-80-20-22"
        }
       ]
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
         "t": "Licensed recyclers: Collected WEEE must be treated by operations holding a valid operating permit (starfsleyfi) (Art. 4, Art.…; treatment: Minimum treatment per Annex II and technical requirements per Annex…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Exported WEEE counts toward collection/recovery duties only if the exporter proves recovery under…"
        }
       ]
      ],
      [
       [
        {
         "t": "collection: 45% of average weight placed on market 2014-2016; from 2019 65% of average…; recovery: 85% (cat 1,4), 80% (cat 2), 75% (cat 5,6) (WEEE by Annex I category); recycling: 80% prepared for re-use and recycled (cat 1,4), 70% (cat 2), 55% (cat 5,6);…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Treaters keep records of treated quantities and hazardous substances available to…"
        }
       ]
      ],
      [
       [
        {
         "t": "files.reglugerd.is",
         "href": "https://files.reglugerd.is/pdf/1061-2018/current"
        }
       ]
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
         "t": "Certified recyclers: Reg. 22(1)(b) S.I. 149/2014: waste contractor used by the producer must ensure WEEE is treated according to…; treatment: WEEELABEX or EN equivalent"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted (EU rule)"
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
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "Treaters/exporters report to the national authority or register as required by Directive…"
        }
       ]
      ],
      [
       [
        {
         "t": "epa.ie",
         "href": "https://www.epa.ie/publications/compliance--enforcement/waste/Summary-of-changes-under-the-new-WEEE-Regulations-%28S-I--No--149-of-2014%29.pdf"
        }
       ]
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
         "t": "Licensed recyclers: CORRECTION: D.Lgs. 49/2014 Art. 18 requires treatment in permitted plants meeting Annexes VII and VIII and…; treatment: Annexes VII-VIII of D.Lgs. 49/2014 and best available techniques; no…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted (EU rule)"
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
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "Plants report quantities to CdCRAEE annually (D.Lgs. 49/2014)."
        }
       ]
      ],
      [
       [
        {
         "t": "normattiva.it",
         "href": "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2014-03-14;49"
        }
       ]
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
         "t": "Licensed recyclers: Waste-management permit under the national WEEE rules implementing Directive 2012/19/EU Art. 8; no national…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted (EU rule)"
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
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "Treaters/exporters report to the national authority or register as required by Directive…"
        }
       ]
      ],
      [
       [
        {
         "t": "likumi.lv",
         "href": "https://likumi.lv/"
        }
       ]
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
         "t": "Certified recyclers: Commission lists LT among the six member states that made the full EN 50625 series (or WEEELABEX) obligatory…; treatment: EN 50625 series / WEEELABEX obligatory by law (per Commission)"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted (EU rule)"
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
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "Treaters/exporters report to the national authority or register as required by Directive…"
        }
       ]
      ],
      [
       [
        {
         "t": "content.euissuetracker.com",
         "href": "https://content.euissuetracker.com/wp-content/uploads/sites/2/2025/07/02-JULY-25_EC-Staff-working-document-evaluation-of-the-Directive-201219EU-on-waste-electrical-and-electronic-equipment-WEEE.pdf"
        }
       ]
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
         "t": "Licensed recyclers: Waste permit; Commission lists LU among states with national minimum treatment requirements beyond the…; treatment: EN 50625 (mandatory per WEEE Forum; national minimum treatment…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted (EU rule)"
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
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "Treaters/exporters report to the national authority or register as required by Directive…"
        }
       ]
      ],
      [
       [
        {
         "t": "content.euissuetracker.com",
         "href": "https://content.euissuetracker.com/wp-content/uploads/sites/2/2025/07/02-JULY-25_EC-Staff-working-document-evaluation-of-the-Directive-201219EU-on-waste-electrical-and-electronic-equipment-WEEE.pdf"
        }
       ]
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
         "t": "Licensed recyclers: Waste-management permit under the national WEEE rules implementing Directive 2012/19/EU Art. 8; no national…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted (EU rule)"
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
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "Treaters/exporters report to the national authority or register as required by Directive…"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.mt",
         "href": "https://legislation.mt/eli/ln/2026/163/eng"
        }
       ]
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
         "t": "Licensed recyclers: Selective treatment per Annex 6 to the Regulation; treatment operator authorisation under general waste law;…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Not extracted; Basel/general shipment rules assumed."
        }
       ]
      ],
      [
       [
        {
         "t": "collection: 5% (2020), 10% (2021), 15% (2022), 20% (2023), 25% (2024), 30% (2025)…; recovery: 80% recovered/75% re-use and recycling of components (cat 1,10); 75/65 (cat…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Not read. (not yet confirmed from an official source)"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/mol178565.pdf"
        }
       ]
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
         "t": "Licensed recyclers: Treatment requires a waste-management permit under national law implementing Directive 2012/19/EU Art. 8 and…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Law on Waste Management 2024 Arts. 95-97: cross-border movement needs movement documentation and a…"
        }
       ]
      ],
      [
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
         "t": "Treaters/exporters report to the national authority or register as required by Directive… (not yet confirmed from an official source)"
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
         "t": "Netherlands"
        }
       ]
      ],
      [
       [
        {
         "t": "Certified recyclers: Dutch WEEE rules require WEEE to be treated according to the CENELEC standard: the Regeling AEEA lists the…; treatment: NEN-EN 50625 series (via Regeling AEEA)"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted (EU rule)"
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
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "Treaters/exporters report to the national authority or register as required by Directive…"
        }
       ]
      ],
      [
       [
        {
         "t": "stichting-open.org",
         "href": "https://www.stichting-open.org/?p=1893"
        }
       ]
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
         "t": "Licensed recyclers: Treatment/recovery operator must hold the permit required by the Law on Waste Management (definition of…; treatment: Best available treatment, recovery and recycling techniques (Art.…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Art. 23(9)-(11): WEEE exported under waste-management rules; exported quantity counts toward…"
        }
       ]
      ],
      [
       [
        {
         "t": "collection: 25% (2022), 30% (2023), 35% (2024), 40% (2025), 45% (2026), 55% (2027), 65%…; recovery: 85% (cat 1,3,4), 80% (cat 2), 75% (cat 5,6) (separately collected WEEE by…; recycling: 80% prepared for re-use and recycled (cat 1,3,4), 70% (cat 2), 55% (cat 5,6);…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Operators keep kg records by category of inputs and outputs and report to the producer…"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/mac209472.pdf"
        }
       ]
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
         "t": "Licensed recyclers: First treaters and exporters need a permit under the Pollution Control Act (s.1-23). Return companies must…; treatment: Best available techniques (s.1-22); weigh inputs/outputs; manual…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: s.1-24: each used EE product must be functionally tested and assessed for hazardous substances…"
        }
       ]
      ],
      [
       [
        {
         "t": "recovery: 85% recovered / 80% re-used+recycled (groups 1,4); 80/70 (group 2); 75/55…; recycling: 80% material recycled (group 3 (lamps)); collection: Return companies: 75% in latest year and 90% over three years (collective…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Treaters keep annual accounts of received/treated quantities, removed components and…"
        }
       ]
      ],
      [
       [
        {
         "t": "lovdata.no",
         "href": "https://lovdata.no/dokument/SF/forskrift/2004-06-01-930/KAPITTEL_1"
        }
       ]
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
         "t": "Licensed recyclers: General waste permits plus an annual external audit of every treatment plant by an accredited EMAS…; treatment: Annual EMAS-verifier audit of treatment plants (no EN 50625 duty)"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Export of WEEE waste for treatment must follow Regulations 1013/2006 and 1418/2007 (Art. 9); no…"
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
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "Treaters/exporters report to the national authority or register as required by Directive…"
        }
       ]
      ],
      [
       [
        {
         "t": "api.sejm.gov.pl",
         "href": "https://api.sejm.gov.pl/eli/acts/DU/2015/1688/text.pdf"
        }
       ]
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
         "t": "Licensed recyclers: Waste permit under Decree-Law 152-D/2017; Commission lists PT among states with national provisions…; treatment: Elements of EN 50625 in national provisions (per Commission)"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted (EU rule)"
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
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "Treaters/exporters report to the national authority or register as required by Directive…"
        }
       ]
      ],
      [
       [
        {
         "t": "content.euissuetracker.com",
         "href": "https://content.euissuetracker.com/wp-content/uploads/sites/2/2025/07/02-JULY-25_EC-Staff-working-document-evaluation-of-the-Directive-201219EU-on-waste-electrical-and-electronic-equipment-WEEE.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "RU"
        }
       ]
      ],
      [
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
         "t": "recycling: 25% utilisation norm in 2025 (secondary source); general norms rise about 10…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Not read. (not yet confirmed from an official source)"
        }
       ]
      ],
      [
       [
        {
         "t": "spmag.ru",
         "href": "https://spmag.ru/amp/articles/normativy-utilizacii-dlya-ekologicheskogo-sbora-v-2025-godu"
        }
       ]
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
         "t": "Licensed recyclers: Waste-management permit under the national WEEE rules implementing Directive 2012/19/EU Art. 8; no national…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted (EU rule)"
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
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "Treaters/exporters report to the national authority or register as required by Directive…"
        }
       ]
      ],
      [
       [
        {
         "t": "eur-lex.europa.eu",
         "href": "https://eur-lex.europa.eu/legal-content/EN/NIM/?uri=CELEX:32012L0019"
        }
       ]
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
         "t": "Licensed recyclers: Art. 16(1): collected waste equipment must be treated at a treatment plant with a permit under the waste…; treatment: Best available techniques (Art. 16(4)); treatment per Annex 5,…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Art. 15: exports under the Basel Convention count toward recovery shares only if the exporter…"
        }
       ]
      ],
      [
       [
        {
         "t": "collection: 4 kg per inhabitant per year (household), 2 kg by end 2015 (household waste…; recovery: 80% recovered / 75% re-use+recycled (classes 1,10); 75/65 (3,4); 70/50…; recycling: 80% re-use and recycling of components/materials (gas-discharge lamps)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Operators keep kg records of inputs to and outputs from treatment plants, including…"
        }
       ]
      ],
      [
       [
        {
         "t": "ekologija.gov.rs",
         "href": "https://www.ekologija.gov.rs/sites/default/files/old-documents/Otpad/Pravilnici/PRAVILNIK%20o%20listi%20elektri%C4%8Dnih%20i%20elektronskih%20proizvoda....pdf"
        }
       ]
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
         "t": "Licensed recyclers: Waste permit (Act 79/2015 paras. 41, 89-96); Commission lists SK among states with national provisions…; treatment: Elements of EN 50625 in national provisions (per Commission)"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted (EU rule)"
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
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "Treaters/exporters report to the national authority or register as required by Directive…"
        }
       ]
      ],
      [
       [
        {
         "t": "content.euissuetracker.com",
         "href": "https://content.euissuetracker.com/wp-content/uploads/sites/2/2025/07/02-JULY-25_EC-Staff-working-document-evaluation-of-the-Directive-201219EU-on-waste-electrical-and-electronic-equipment-WEEE.pdf"
        }
       ]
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
         "t": "Certified recyclers: Commission and WEEE Forum both list Slovenia among member states that made the EN 50625 series obligatory by…; treatment: EN 50625 series obligatory by law (per Commission and WEEE Forum)"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted (EU rule)"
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
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "Treaters/exporters report to the national authority or register as required by Directive…"
        }
       ]
      ],
      [
       [
        {
         "t": "content.euissuetracker.com",
         "href": "https://content.euissuetracker.com/wp-content/uploads/sites/2/2025/07/02-JULY-25_EC-Staff-working-document-evaluation-of-the-Directive-201219EU-on-waste-electrical-and-electronic-equipment-WEEE.pdf"
        }
       ]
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
         "t": "Licensed recyclers: RD 110/2015: specific-treatment operators must hold authorization, meet Annex VIII.2 (storage) and Annex…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted (EU rule)"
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
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "Managers report via the national electronic platform (RII-AEE); handovers documented…"
        }
       ]
      ],
      [
       [
        {
         "t": "boe.es",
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
         "t": "Sweden"
        }
       ]
      ],
      [
       [
        {
         "t": "Licensed recyclers: Treatment requires a waste-management permit under national law implementing Directive 2012/19/EU Art. 8 and…; treatment: EN 50625 recommended, not mandatory"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted (EU rule)"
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
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "Treaters/exporters report to the national authority or register as required by Directive…"
        }
       ]
      ],
      [
       [
        {
         "t": "naturvardsverket.se",
         "href": "https://www.naturvardsverket.se/en/guidance/extended-producer-responsibility-epr/producer-responsibility-for-electrical-and-electronic-equipment/"
        }
       ]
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
         "t": "Licensed recyclers: Disposal firms must dispose 'umweltvertraeglich und nach dem Stand der Technik'. Industry-solution recyclers…; treatment: State of the art (VREG disposal requirements Art. 9 in draft:…"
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
         "t": "Recyclers, collection points and take-back parties report quantities and…"
        }
       ]
      ],
      [
       [
        {
         "t": "swico.ch",
         "href": "https://www.swico.ch/media/filer_public/94/a7/94a78bdf-a218-4fb5-9da2-bc59d47fe96b/vreg_vnl_de.pdf"
        }
       ]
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
         "t": "Licensed recyclers: Facilities must obtain an environmental permit and licence from the Ministry (Art. 12(1)(b)); licences…; treatment: TS 13615 (treatment), TS EN 50614 (re-use)"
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
         "t": "collection: 4 kg per person per year (WEEE); collection: 40% in 2025, +5 points a year to 65% in 2030 (WEEE); recovery: 80% recovered/75% recycled (cat 1,10); 75/65 (cat 3,4); 70/50 (cat 2,5,6,7,9);…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Facilities file mass-balance notifications online and keep records 5 years (Art.…"
        }
       ]
      ],
      [
       [
        {
         "t": "resmigazete.gov.tr",
         "href": "https://www.resmigazete.gov.tr/eskiler/2022/12/20221226-1.htm"
        }
       ]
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
         "t": "Licensed recyclers: Treatment of WEEE for evidence notes must be at an Approved Authorised Treatment Facility (AATF) with an…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: WEEE treated at an AATF and then exported must be exported by an Approved Exporter (AE); evidence…"
        }
       ]
      ],
      [
       [
        {
         "t": "recovery: From 2019 (Sch.3 categories): 85% (cat 1,4), 80% (cat 2), 75% (cat 5,6) (WEEE…; recycling: 80% re-used and recycled (cat 1,4), 70% (cat 2), 55% (cat 5,6); lamps 80%…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "AATFs/AEs issue and keep duplicate evidence notes, available to the regulator; AATFs…"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.gov.uk",
         "href": "https://www.legislation.gov.uk/uksi/2013/3113/schedule/11/part/2/made"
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
         "t": "Who may treat it"
        }
       ]
      ],
      [
       [
        {
         "t": "Export"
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
         "t": "Reporting"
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
         "t": "Registered recyclers: Producers, importers and recyclers must register with the Department of Environment; recyclers submit a WEEE…"
        }
       ]
      ],
      [
       [
        {
         "t": "Banned: E-waste imports banned under the Rules and import policy (per TIB policy brief); no export rule…"
        }
       ]
      ],
      [
       [
        {
         "t": "collection: 10% in year 1 rising to 50% by year 5 (Schedule 1 EEE)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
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
         "t": "ti-bangladesh.org",
         "href": "https://ti-bangladesh.org/upload/files/policy-brief/2026/Policy-Brief-on-e-Waste-Management-152-En.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Cambodia"
        }
       ]
      ],
      [
       [
        {
         "t": "Licensed recyclers: Used EEE must be collected via an MoE-permitted take-back system or licensed collectors and treated by…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Re-export to the origin country, or Basel-compliant export under Sub-Decree 16; imports of some…"
        }
       ]
      ],
      [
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
         "t": "six-monthly reports of imported EEE and collected waste (Annex 2)"
        }
       ]
      ],
      [
       [
        {
         "t": "data.opendevelopmentcambodia.net",
         "href": "https://data.opendevelopmentcambodia.net/km/dataset/8718dd32-14bb-4ec3-80eb-19e473ab6e62/resource/7970f73d-3c0d-42dd-a010-e72def1303e9/download/prakas_no.-2196__18.03.2025.pdf"
        }
       ]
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
         "t": "Licensed recyclers: No enterprise may dispose of waste electrical and electronic products without a treatment qualification…; treatment: state technical specifications; eliminated processes banned (art. 15)"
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
         "t": "treaters keep a data system and report to the city environmental authority; data kept 3…"
        }
       ]
      ],
      [
       [
        {
         "t": "lpr.adb.org",
         "href": "https://lpr.adb.org/sites/default/files/resource/%5Bnid%5D/regulation-on-the-administration-of-the-recovery-and-disposal-of-waste-electrical-and-electronic-products.pdf"
        }
       ]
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
         "t": "Registered recyclers: Producers, refurbishers, dismantlers and recyclers must register on the CPCB EPR portal (rule 4); recycler…; treatment: CPCB guidelines for recycling facilities"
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
         "t": "recycling: 60% of EEE placed on market in year Y-X (X = average product life) in 2023-24…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "recyclers file quarterly and annual returns on the portal and record material sent on"
        }
       ]
      ],
      [
       [
        {
         "t": "andamannicobar.gov.in",
         "href": "https://andamannicobar.gov.in/admin-pannel/pressupload/1780374771_The%20E-Waste%28Management%29%20Rules-2022.pdf"
        }
       ]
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
         "t": "No requirement found"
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
         "t": "— (not yet confirmed from an official source)"
        }
       ]
      ],
      [
       [
        {
         "t": "setkab.go.id",
         "href": "https://setkab.go.id/inilah-pp-27-2020-tentang-pengelolaan-sampah-spesifik/"
        }
       ]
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
         "t": "Licensed recyclers: Collected appliances go to manufacturer-designated recycling plants under HARA; waste handling permits apply…; treatment: CFC and HCFC recovery before recycling (HARA)"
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
         "t": "recycling: Air conditioners 80%, CRT TVs 55%, LCD/plasma TVs 74%, fridges/freezers 70%,…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "manifest system from retailer to manufacturer"
        }
       ]
      ],
      [
       [
        {
         "t": "env.go.jp",
         "href": "https://www.env.go.jp/content/900452888.pdf"
        }
       ]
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
         "t": "Licensed recyclers: Waste must go to a recipient with an appropriate licence/permit; liability stays with the shipper until…"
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
         "t": "— (not yet confirmed from an official source)"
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
         "t": "Licensed recyclers: Industrial e-waste (SW110) must be recovered at DOE-licensed facilities."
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
         "t": "doe.gov.my",
         "href": "https://www.doe.gov.my/wp-content/uploads/2021/08/Environmental_Quality_Scheduled_Wastes_Regulations_2005_-_P.U.A_294-2005.pdf"
        }
       ]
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
         "t": "Registered recyclers: WEEE treaters, transporters and generators must register under DAO 2013-22 (hazardous waste rules)."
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
         "t": "emb.gov.ph",
         "href": "https://www.emb.gov.ph/wp-content/uploads/2018/06/dao-2013-22.pdf"
        }
       ]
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
         "t": "Licensed recyclers: Consumer e-waste goes to NEA-licensed recyclers, who must meet material recovery targets, remove specified…"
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
         "t": "material_recovery: recyclers must meet NEA material recovery targets (figures not…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "recyclers submit quarterly reports; the PRS operator tracks and reports e-waste collected"
        }
       ]
      ],
      [
       [
        {
         "t": "nea.gov.sg",
         "href": "https://www.nea.gov.sg/service-and-information/waste-management/waste-minimisation-recycling/epr-system"
        }
       ]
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
         "t": "Licensed recyclers: Obligated producers must hand wastes to a person permitted to recycle under the Wastes Control Act art.…; treatment: recycling methods and standards under art. 16-2 (annexes not read)"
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
         "t": "recycling: annual per-head recycling target set by the Minister under a five-year…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "producers submit recycling plans and results to the Minister (art. 17)"
        }
       ]
      ],
      [
       [
        {
         "t": "importlicensing.wto.org",
         "href": "https://importlicensing.wto.org/sites/default/files/members/78/Act%20on%20Resource%20Circulation%20of%20Electrical%20and%20Electronic%20Equipment%20and%20Vehicles_27.12.2016.pdf"
        }
       ]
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
         "t": "Licensed recyclers: E-waste handling needs a Scheduled Waste Management licence from the CEA (hazardous-waste rules), per slice."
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
         "t": "— (not yet confirmed from an official source)"
        }
       ]
      ],
      [
       [
        {
         "t": "documents.gov.lk",
         "href": "https://www.documents.gov.lk/view/bill/2026/5/32-2026_E.pdf"
        }
       ]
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
         "t": "Registered recyclers: Collection and disposal enterprises above a set scale register with the local authority and report volumes…; treatment: Standards (2018): enclosed, roofed plants with impermeable floors;…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Treatment must be domestic (Art. 6). Export, transit or transshipment of resulting waste must meet…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill and incineration"
        }
       ]
      ],
      [
       [
        {
         "t": "Collectors and disposers report volumes to the local authority; subsidy volumes audited…"
        }
       ]
      ],
      [
       [
        {
         "t": "law.moj.gov.tw",
         "href": "https://law.moj.gov.tw/LawClass/LawAll.aspx?pcode=O0050079"
        }
       ]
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
         "t": "Licensed recyclers: Recyclers hired by producers or a PRO must hold an environmental permit or component permit covering the…; treatment: dismantle, sort and recover by material; grind glass for other…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Collection for export to foreign recyclers or refurbishers needs Basel Convention notification…"
        }
       ]
      ],
      [
       [
        {
         "t": "recycling: 5% fridges/freezers/ACs/ovens; 9% washers/dryers/speakers; 7% TVs/monitors;…"
        }
       ]
      ],
      [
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
         "t": "Who may treat it"
        }
       ]
      ],
      [
       [
        {
         "t": "Export"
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
         "t": "Reporting"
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
         "t": "Licensed recyclers: Collection, transport, treatment and recycling of e-waste need a licence from the competent authority (SCE);…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Per FAOLEX abstract of Ministerial Order 5 of 2021: e-waste imports prohibited subject to…"
        }
       ]
      ],
      [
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
         "t": "— (not yet confirmed from an official source)"
        }
       ]
      ],
      [
       [
        {
         "t": "leap.unep.org",
         "href": "https://leap.unep.org/en/countries/bh/national-legislation/ministerial-order-no-5-2021-regarding-electrical-and-electronic"
        }
       ]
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
         "t": "Licensed recyclers: Treatment facilities must meet facility rules (impermeable surfaces, roofing, drainage, leachate treatment)…; treatment: minimum treatment steps in Second Schedule: remove PCB transformers,…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Collection-centre operators may export only in line with this and other law (s.37(2)); producers…"
        }
       ]
      ],
      [
       [
        {
         "t": "recycling: 50% of equipment weight sold each year, net of reuse; transitional 15% in…"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "facility operators keep monthly records and report to the Director (s.39)"
        }
       ]
      ],
      [
       [
        {
         "t": "he.wikisource.org",
         "href": "https://he.wikisource.org/wiki/חוק_לטיפול_סביבתי_בציוד_חשמלי_ואלקטרוני_ובסוללות"
        }
       ]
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
         "t": "Licensed recyclers: Treatment facilities need a Ministry permit (Art. 8); producers must contract a certified treatment facility…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Export of e-waste or components needs the Ministry written consent (2022 article quoting the…"
        }
       ]
      ],
      [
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
         "t": "producers report WEEE quantities generated, collected and treated (secondary) (not yet confirmed from an official source)"
        }
       ]
      ],
      [
       [
        {
         "t": "adherent.com",
         "href": "https://www.adherent.com/?p=5277"
        }
       ]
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
         "t": "No requirement found"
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
         "t": "uqn.gov.sa",
         "href": "https://www.uqn.gov.sa/details?p=18289"
        }
       ]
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
         "t": "Licensed recyclers: WEEE generators must use Tadweer-permitted collectors and send WEEE only to Tadweer-permitted facilities…"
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
         "t": "e-manifest for WEEE movements"
        }
       ]
      ],
      [
       [
        {
         "t": "ead.gov.ae",
         "href": "https://www.ead.gov.ae/-/media/Project/EAD/EAD/Documents/Waste-managements/3-Circulars/Recycling-of-Waste-Electronics-and-Electrical-Equipment-WEEE-in-the-Emirate-of-Abu-Dhabi.pdf"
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
         "t": "Who may treat it"
        }
       ]
      ],
      [
       [
        {
         "t": "Export"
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
         "t": "Reporting"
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
         "t": "Registered recyclers: Ley 14.321 creates a registry of RAEE gestores (Buenos Aires province); collection and final-disposal…"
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
         "t": "recovery: 70% recovery by average weight per appliance; 65% reuse and recycling of…; recovery: 65% recovery; 55% reuse and recycling (cat. 3 and 4: IT/telecom, consumer…; recovery: 60% recovery; 40% reuse and recycling (cat. 2, 5, 6, 7, 9) (small appliances…"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "Authority inspects producers and gestores; registry reporting"
        }
       ]
      ],
      [
       [
        {
         "t": "ambiente.gba.gob.ar",
         "href": "https://www.ambiente.gba.gob.ar/sites/default/files/LEY%2014321.pdf"
        }
       ]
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
         "t": "No requirement found"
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
         "t": "Registered recyclers: Ley 755 art. 33: anyone providing collection, transport, treatment or final-disposal services for waste must…"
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
         "t": "DS 2954 art. 49(h): producers' compliance programmes must include compliance reports;…"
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
         "t": "Licensed recyclers: Art. 13: only recyclers holding an environmental licence from a Sisnama agency, qualified by the managing…; treatment: ABNT NBR 16156:2013 (WEEE reverse-logistics manufacturing/treatment)…"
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
         "t": "collection: 1% (2021), 3% (2022), 6% (2023), 12% (2024), 17% (2025) by weight of 2018…"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "Annual performance report to the Ministry of the Environment by 31 March (Art. 56);…"
        }
       ]
      ],
      [
       [
        {
         "t": "planalto.gov.br",
         "href": "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/decreto/D10240.htm"
        }
       ]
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
         "t": "Licensed recyclers: Art. 36-37: gestores must be authorised under sanitary rules and registered in the RETC Ventanilla Unica;…; treatment: NCh 3241:2017 and NCh 3301:2017 for cooling equipment"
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
         "t": "collection and recovery: 3% year 1, 5%, 8%, 12%, 16%, 20%, 24%, 30%, 37%, 45% from year…; collection and recovery: Specific target 6% year 3 rising to 30% from year 9 (cooling…"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "Annual report certified by external auditors (Art. 18-19)"
        }
       ]
      ],
      [
       [
        {
         "t": "diariooficial.interior.gob.cl",
         "href": "https://www.diariooficial.interior.gob.cl/publicaciones/2026/05/07/44443/01/2805526.pdf"
        }
       ]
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
         "t": "Licensed recyclers: Res. 0851/2022: gestores must hold an environmental licence or authorisation and issue certificates of…"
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
         "t": "collection: Weight target = amount placed on market x collection percentage from Annexes…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Annual report via VITAL; gestor certificates within 90 days (Art. 22)"
        }
       ]
      ],
      [
       [
        {
         "t": "cancilleria.gov.co",
         "href": "https://cancilleria.gov.co/normograma/compilacion/docs/resolucion_minambienteds_0851_2022.htm"
        }
       ]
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
         "t": "Registered recyclers: Decreto 35933-S Art. 16: e-waste treatment operators must be registered with the Ministry of Health and…"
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
         "t": "recovery: Annual recovery targets set and published by the compliance authority; no…"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "Annual volumes and types to Ministry of Health"
        }
       ]
      ],
      [
       [
        {
         "t": "binasss.sa.cr",
         "href": "https://www.binasss.sa.cr/opac-ms/media/digitales/Gesti%c3%b3n%20Integral%20de%20los%20Residuos%20Electr%c3%b3nicos.pdf"
        }
       ]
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
         "t": "Licensed recyclers: Decreto 253-23: gestores must be authorised and registered; the exporter is the gestor, who must ensure the…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Export of RAEE or components only by the Dominican gestor, who must report the systems the…"
        }
       ]
      ],
      [
       [
        {
         "t": "collection and recycling: Set after a one-year baseline as a percentage of generated…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Traceability records; audit reports public"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/dom218394.pdf"
        }
       ]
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
         "t": "Licensed recyclers: Acuerdo Ministerial 191 (used mobile phones): promoters of dismantling, refurbishment, recycling, treatment…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Art. 28: export for reuse, repair, recycling, treatment or disposal follows the Basel Convention…"
        }
       ]
      ],
      [
       [
        {
         "t": "collection: At least 3% of used phones managed against annual imports (or units placed…"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill and incineration"
        }
       ]
      ],
      [
       [
        {
         "t": "Art. 15: importers/manufacturers file monthly declarations of receipt, handling and…"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/ecu123647.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Honduras"
        }
       ]
      ],
      [
       [
        {
         "t": "No requirement found"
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
         "t": "— (not yet confirmed from an official source)"
        }
       ]
      ],
      [
       [
        {
         "t": "serna.gob.hn",
         "href": "https://serna.gob.hn/wp-content/uploads/2024/11/ESTRATEGIA-NACIONAL-SOBRE-GESTION-DE-RAEEE.pdf"
        }
       ]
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
         "t": "Licensed recyclers: DS 009-2019-MINAM Art. 27: RAEE operators must own a valorisation plant, be registered in the MINAM…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Art. 28 e: exports follow competent-authority procedures; annual declaration must document exports…"
        }
       ]
      ],
      [
       [
        {
         "t": "collection: 28% of baseline weight in 2024 (16% 2020, 19%, 22%, 25%) (IT/telecom and…; collection: 16% in 2024 (4% 2020, 7%, 10%, 13%) (large and small appliances (cat. 1, 2))"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Operator annual declaration to MINAM with quantities, destinations and final disposal…"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/per193514.pdf"
        }
       ]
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
         "t": "Licensed recyclers: Art. 42: Ministry of Environment authorisation needed for centralised storage, dismantling, recycling and…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Art. 50: hazardous RAEE exports follow the Basel Convention; Art. 19 gives priority to national…"
        }
       ]
      ],
      [
       [
        {
         "t": "collection: 40% of RAEE generated within 2 years, 60% within 4 years (general-use EEE); recovery: 85% of collected RAEE valorised within 5 years (general-use EEE)"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "Annual audited performance reports (Art. 30); traceability at every stage (Art. 39)"
        }
       ]
      ],
      [
       [
        {
         "t": "impo.com.uy",
         "href": "https://www.impo.com.uy/bases/decretos-reglamento/292-2024"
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
         "t": "Who may treat it"
        }
       ]
      ],
      [
       [
        {
         "t": "Export"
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
         "t": "Reporting"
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
         "t": "Licensed recyclers: Management may be entrusted only to an approved operator (operateur agree) under a specification and…; treatment: Annexes II and III technical requirements, selective treatment (art.…"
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
         "t": "producers report quantities and disposal routes to a national register (art. 12)"
        }
       ]
      ],
      [
       [
        {
         "t": "pseau.org",
         "href": "https://www.pseau.org/outils/ouvrages/minepded_arrete_conjoint_n_005_minepded_mincommerce_du_24_octobre_2012_fixant_les_conditions_specifiques_de_gestion_des_equipements_electriques_et_electroniques_ainsi_que_l_elimination_des_dechets_issus_de_ces_equipements_2012.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Côte d'Ivoire"
        }
       ]
      ],
      [
       [
        {
         "t": "Licensed recyclers: All actors must register with the DEEE register and obtain approval (agrement) from the environment…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Any export of WEEE needs authorisation from the environment minister (art. 17); import of WEEE…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill and incineration"
        }
       ]
      ],
      [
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
         "href": "https://faolex.fao.org/docs/pdf/IVC187371.pdf"
        }
       ]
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
         "t": "Licensed recyclers: Persons running collection centres, storage and transport (and the other regulated activities) must apply to…"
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
         "t": "Storage centre owners keep records of date, type, origin and quantity of e-waste…"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/eth216623.pdf"
        }
       ]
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
         "t": "Licensed recyclers: Recyclers must register and obtain an EPA permit, and the facility must be registered as a recycler for…; treatment: best available technology and practice (reg 57)"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Producers may export e-waste for treatment or recovery only through an approved exporter, with…"
        }
       ]
      ],
      [
       [
        {
         "t": "recovery: 80% by average weight of equipment recovered, and 75% of components re-used…; recovery: 75% recovered by weight, 50% of components re-used and recycled (categories 3…; recovery: 70% recovered by weight; 80% of lamp components re-used and recycled…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "annual returns to EPA by 15 March (reg 50(1)(f))"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/gha206927.pdf"
        }
       ]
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
         "t": "Licensed recyclers: Draft 2025 E-waste Regulations require NEMA-licensed recyclers; refurbishment must be considered before…; treatment: Draft Reg 13(1) and Sixth Schedule: dismantle and segregate into…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Draft Reg 13(5): parts that cannot be recycled in Kenya exported in accordance with s.91 of the…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "draft: recyclers report tonnage received, recovered materials, technologies and exports…"
        }
       ]
      ],
      [
       [
        {
         "t": "nema.go.ke",
         "href": "https://nema.go.ke/wp-content/uploads/2025/11/ELECTRICAL-AND-ELECTRONIC-WASTE-MANAGEMENT-REGULATIONS-2025-FOR-PUBLICATION-min.pdf"
        }
       ]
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
         "t": "Licensed recyclers: Recyclers must register with NESREA under the Thirteenth Schedule, hold a recycling permit (12 months,…; treatment: recycling must follow Agency guidelines and ESM principles"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Export or transit of e-waste requires a transaction-specific trans-boundary movement permit from…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill and incineration"
        }
       ]
      ],
      [
       [
        {
         "t": "recyclers file annual returns by 30 June; records kept 6 years"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/nig225823.pdf"
        }
       ]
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
         "t": "Licensed recyclers: RURA issues an e-waste recycling licence; collectors must forward waste to a RURA-licensed recycler…"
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
         "t": "— (not yet confirmed from an official source)"
        }
       ]
      ],
      [
       [
        {
         "t": "rwandalii.org",
         "href": "https://rwandalii.org/akn/rw/officialGazette/government-gazette/2018-07-30/31/mul@2018-07-30"
        }
       ]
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
         "t": "Licensed recyclers: EPR notice and regulations do not set a recycler standard; recycling facilities need a waste management…"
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
         "t": "collection_recycling: 36,000 t in year 1, 47,000 t, 61,000 t, 79,000 t, 103,000 t in…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "schemes report generated, collected, diverted, exported and disposed quantities; DFFE…"
        }
       ]
      ],
      [
       [
        {
         "t": "gov.za",
         "href": "https://www.gov.za/sites/default/files/gcis_document/202011/43880gon1185.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Tanzania"
        }
       ]
      ],
      [
       [
        {
         "t": "Licensed recyclers: A permit is required to own or operate a recovery or recycling plant, and for collection, storage and…"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Separate permits are required for export, import and transit of e-waste, with notification to…"
        }
       ]
      ],
      [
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
         "t": "permit register kept by the Minister (reg 67)"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/tan215574.pdf"
        }
       ]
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
         "t": "Licensed recyclers: Collected e-waste must go to a waste handler authorised under the Act; handlers must segregate materials and…; treatment: segregation of materials and hazardous components (reg 41(3)-(4))"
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "stewards and local governments record quantities and types received and exported or…"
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
         "t": "No requirement found"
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
         "t": "Who may treat it"
        }
       ]
      ],
      [
       [
        {
         "t": "Export"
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
         "t": "Reporting"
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
         "t": "Certified recyclers: Recycling must be done by a person certified to AS/NZS 5377 at a certified facility, and in line with that…; treatment: AS/NZS 5377"
        }
       ]
      ],
      [
       [
        {
         "t": "Restricted: Exported products count toward the scheme only if the administrator reports unit counts and…"
        }
       ]
      ],
      [
       [
        {
         "t": "recycling: 70% of waste arising in 2021-22, rising 2 points a year to 78% in 2025-26,…; material_recovery: 90% by weight of recycled product sent on for processing into usable…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "administrator annual, quarterly and membership reports plus audit report; records kept 5…"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.gov.au",
         "href": "https://legislation.gov.au/F2021L00624/asmade/2021-05-25/text/original/epub/OEBPS/document_1/document_1.html"
        }
       ]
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
         "t": "No requirement found"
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
         "t": "epa.nsw.gov.au",
         "href": "https://www.epa.nsw.gov.au/Your-environment/Recycling-and-reuse/warr-strategy/product-stewardship-schemes/batteries"
        }
       ]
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
         "t": "No requirement found"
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
         "t": "gazette.govt.nz",
         "href": "https://gazette.govt.nz/notice/id/2020-go3343"
        }
       ]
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
         "t": "No requirement found"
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill"
        }
       ]
      ],
      [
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
         "t": "Victoria"
        }
       ]
      ],
      [
       [
        {
         "t": "No requirement found"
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.vic.gov.au",
         "href": "https://www.legislation.vic.gov.au/in-force/statutory-rules/environment-protection-regulations-2021/011"
        }
       ]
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
         "t": "No requirement found; treatment: AS 5377:2022 as the reasonable-steps benchmark"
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill"
        }
       ]
      ],
      [
       [
        {
         "t": "e-waste service providers keep records; significant entities report by 31 July each…"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.wa.gov.au",
         "href": "https://www.legislation.wa.gov.au/legislation/prod/filestore.nsf/FileURL/mrdoc_47040.pdf/$FILE/Waste%20Avoidance%20and%20Resource%20Recovery%20%28e-waste%29%20Regulations%202024%20-%20%5B00-00-00%5D.pdf"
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
   "text": "What this means for a company selling electronics"
  },
  {
   "k": "list",
   "ordered": false,
   "items": [
    [
     [
      {
       "t": "Check the scope model first, then the product.",
       "b": 1
      },
      {
       "t": " In an open-scope market such as the EU or the UK, assume anything with a plug or battery is in unless an exclusion names it. In a list market, check the exact definition: US screen-size floors run from 4 to 9 inches, and most programs cover household waste only."
      }
     ]
    ],
    [
     [
      {
       "t": "Find the route before the fee.",
       "b": 1
      },
      {
       "t": " In most of Europe you choose among competing PROs; in Canadian provinces there is usually one; in most US states you file your own plan or pay a state fee. The route decides who invoices you and what you report."
      }
     ]
    ],
    [
     [
      {
       "t": "Battery-containing products are the moving edge.",
       "b": 1
      },
      {
       "t": " California's battery-embedded product fee (1.5% of price, capped at $15), BC's new category, Germany's seller take-back of e-cigarettes and Latvia's €2 per-piece tax all reach products that older lists left out."
      }
     ]
    ],
    [
     [
      {
       "t": "Fees are set in four different ways.",
       "b": 1
      },
      {
       "t": " PRO fees by weight or category (most of Europe), consumer fees at sale (California's $4 to $6 per screen device, several Canadian provinces), state fees and taxes (Hungary, Latvia, Türkiye, Russia), and per-item import levies (Ghana; Tanzania, US$1.50 for computers and phones; the Bahamas, US$5 to US$15). Budget each market on its own model."
      }
     ]
    ],
    [
     [
      {
       "t": "Hazardous-substance rules travel separately.",
       "b": 1
      },
      {
       "t": " A product outside a take-back list can still fall under RoHS-type limits, and China's updated compliance catalogue applies from Aug 1, 2027."
      }
     ]
    ],
    [
     [
      {
       "t": "Ask your PRO or recycler where the e-waste goes.",
       "b": 1
      },
      {
       "t": " Several markets require certified or licensed recyclers and restrict exports, so check that the recyclers behind your PRO or your own plan qualify in each market."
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
       "t": "Alberta",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "albertarecycling.ca",
       "href": "https://www.albertarecycling.ca/wp-content/uploads/2025/03/Electronic-Products-Definitions-and-Fees.pdf"
      }
     ]
    ],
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
       "t": "normas.gba.gob.ar",
       "href": "https://normas.gba.gob.ar/ar-b/ley/2011/14321/11491"
      },
      {
       "t": " · "
      },
      {
       "t": "ambiente.gba.gob.ar",
       "href": "https://www.ambiente.gba.gob.ar/sites/default/files/LEY%2014321.pdf"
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
       "href": "https://arkleg.state.ar.us/Acts/FTPDocument?path=%2FACTS%2F2023R%2FPublic%2F&file=676.pdf&ddBienniumSession=2023%2F2023R"
      }
     ]
    ],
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
       "href": "https://legislation.gov.au/F2021L00624/asmade/2021-05-25/text/original/epub/OEBPS/document_1/document_1.html"
      },
      {
       "t": " · "
      },
      {
       "t": "consult.dcceew.gov.au",
       "href": "https://consult.dcceew.gov.au/regulation-small-electrical-products-solar-pv"
      }
     ]
    ],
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
       "t": "ris.bka.gv.at",
       "href": "https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20004052"
      }
     ]
    ],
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
       "t": "sce.gov.bh",
       "href": "https://www.sce.gov.bh"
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
       "t": "recupel.be",
       "href": "https://www.recupel.be/en/place-appliances-market/what-recupel-contribution"
      },
      {
       "t": " · "
      },
      {
       "t": "recupel.be",
       "href": "https://www.recupel.be/en/place-appliances-market/take-back-obligation"
      },
      {
       "t": " · "
      },
      {
       "t": "news.belgium.be",
       "href": "https://news.belgium.be/fr/node/37888/pdf"
      }
     ]
    ],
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
       "t": "Bosnia and Herzegovina",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/bih149213.pdf"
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
       "href": "https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/decreto/D10240.htm"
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
       "href": "https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/449_2004"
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
       "t": "moew.government.bg",
       "href": "https://www.moew.government.bg/"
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
       "t": "calrecycle.ca.gov",
       "href": "https://calrecycle.ca.gov/electronics/recyclingfee/"
      },
      {
       "t": " · "
      },
      {
       "t": "cdtfa.ca.gov",
       "href": "https://cdtfa.ca.gov/taxes-and-fees/covered-electronic-waste-recycling-fee/"
      },
      {
       "t": " · "
      },
      {
       "t": "leginfo.legislature.ca.gov",
       "href": "https://leginfo.legislature.ca.gov/faces/codes_displayText.xhtml?lawCode=PRC&division=30.&title=&part=3.&chapter=6.&article="
      }
     ]
    ],
    [
     [
      {
       "t": "Cambodia",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "data.opendevelopmentcambodia.net",
       "href": "https://data.opendevelopmentcambodia.net/km/dataset/8718dd32-14bb-4ec3-80eb-19e473ab6e62/resource/7970f73d-3c0d-42dd-a010-e72def1303e9/download/prakas_no.-2196__18.03.2025.pdf"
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
       "t": "pseau.org",
       "href": "https://www.pseau.org/outils/ouvrages/minepded_arrete_conjoint_n_005_minepded_mincommerce_du_24_octobre_2012_fixant_les_conditions_specifiques_de_gestion_des_equipements_electriques_et_electroniques_ainsi_que_l_elimination_des_dechets_issus_de_ces_equipements_2012.pdf"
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
       "t": "canada.ca",
       "href": "https://www.canada.ca/en/environment-climate-change/services/managing-reducing-waste/cross-border-regulations/cross-border.html"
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
       "href": "https://www.diariooficial.interior.gob.cl/publicaciones/2026/05/07/44443/01/2805526.pdf"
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
       "t": "szs.mof.gov.cn",
       "href": "https://szs.mof.gov.cn/zt/mlqd_8464/zcgd/202401/t20240118_3926323.htm"
      },
      {
       "t": " · "
      },
      {
       "t": "mee.gov.cn",
       "href": "https://www.mee.gov.cn/xxgk2018/xxgk/xxgk04/202502/t20250213_1102236.html"
      },
      {
       "t": " · "
      },
      {
       "t": "gov.cn",
       "href": "https://www.gov.cn/gongbao/content/2016/content_5065677.htm"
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
       "t": "cancilleria.gov.co",
       "href": "https://cancilleria.gov.co/normograma/compilacion/docs/resolucion_minambienteds_0851_2022.htm"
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
       "t": "cdphe.colorado.gov",
       "href": "https://cdphe.colorado.gov/hm/info-landfill-operators-waste-haulers-electronic-waste"
      },
      {
       "t": " · "
      },
      {
       "t": "leg.colorado.gov",
       "href": "https://leg.colorado.gov/bills/hb24-1121"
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
       "href": "https://www.cga.ct.gov/current/pub/chap_446n.htm"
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
       "t": "binasss.sa.cr",
       "href": "https://www.binasss.sa.cr/opac-ms/media/digitales/Gesti%c3%b3n%20Integral%20de%20los%20Residuos%20Electr%c3%b3nicos.pdf"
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
       "href": "https://narodne-novine.nn.hr/clanci/sluzbeni/full/2023_10_124_1717.html"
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
       "t": "cylaw.org",
       "href": "https://www.cylaw.org/KDP/data/2015_1_73.pdf"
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
       "t": "zakonyprolidi.cz",
       "href": "https://www.zakonyprolidi.cz/cs/2020-542"
      }
     ]
    ],
    [
     [
      {
       "t": "Côte d'Ivoire",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/IVC187371.pdf"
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
       "href": "https://www.retsinformation.dk/eli/lta/2025/942"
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
       "href": "https://code.dccouncil.gov/us/dc/council/code/sections/8-1041.04"
      },
      {
       "t": " · "
      },
      {
       "t": "code.dccouncil.gov",
       "href": "https://code.dccouncil.gov/us/dc/council/code/sections/8-1041.07"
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
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/dom218394.pdf"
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
       "t": "ambiente.gob.ec",
       "href": "https://www.ambiente.gob.ec/wp-content/uploads/downloads/2022/07/Acuerdo-Ministerial-Nro.-MAATE-2022-067.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "suiadoc.ambiente.gob.ec",
       "href": "http://suiadoc.ambiente.gob.ec/documents/10179/249439/AM+191+pdf_txt.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "ambiente.gob.ec",
       "href": "https://www.ambiente.gob.ec/wp-content/uploads/downloads/2018/08/Acuerdo-190-2013-Post-Consumo-Equipos-Electricos-y-Electronicos.pdf"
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
       "t": "riigiteataja.ee",
       "href": "https://www.riigiteataja.ee/akt/113032019103"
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
       "t": "dfp.gov.et",
       "href": "https://dfp.gov.et/sites/default/files/images/resource/E-waste%20Managment%20Plan%29__Final_published_23.pdf"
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
       "href": "https://eur-lex.europa.eu/eli/dir/2012/19/2024-04-08/eng"
      },
      {
       "t": " · "
      },
      {
       "t": "eur-lex.europa.eu",
       "href": "https://eur-lex.europa.eu/eli/dir/2024/884/oj/eng"
      },
      {
       "t": " · "
      },
      {
       "t": "eur-lex.europa.eu",
       "href": "https://eur-lex.europa.eu/eli/dir/2011/65/2026-07-01/eng"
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
       "href": "https://www.finlex.fi/fi/lainsaadanto/saadoskokoelma/2026/188"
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
       "t": "legifrance.gouv.fr",
       "href": "https://www.legifrance.gouv.fr/codes/id/LEGITEXT000006074220/"
      },
      {
       "t": " · "
      },
      {
       "t": "ecologie.gouv.fr",
       "href": "https://www.ecologie.gouv.fr/politiques-publiques/indice-durabilite"
      },
      {
       "t": " · "
      },
      {
       "t": "legifrance.gouv.fr",
       "href": "https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000041553759"
      }
     ]
    ],
    [
     [
      {
       "t": "Georgia",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "matsne.gov.ge",
       "href": "https://matsne.gov.ge/ka/document/view/4877952/4"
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
       "href": "https://www.gesetze-im-internet.de/elektrog_2015/BJNR173910015.html"
      },
      {
       "t": " · "
      },
      {
       "t": "gesetze-im-internet.de",
       "href": "https://www.gesetze-im-internet.de/elektrog_2015/__17.html"
      },
      {
       "t": " · "
      },
      {
       "t": "gesetze-im-internet.de",
       "href": "https://www.gesetze-im-internet.de/elektrostoffv/"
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
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/gha205550.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/gha206927.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/gha232276.pdf"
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
       "href": "https://www.e-nomothesia.gr/"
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
       "href": "https://data.capitol.hawaii.gov/hrscurrent/Vol06_Ch0321-0344/HRS0339D/HRS_0339D-0022.htm"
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
       "t": "njt.jog.gov.hu",
       "href": "https://njt.jog.gov.hu/jogszabaly/2023-80-20-22"
      },
      {
       "t": " · "
      },
      {
       "t": "njt.jog.gov.hu",
       "href": "https://njt.jog.gov.hu/jogszabaly/2023-8-20-8Y"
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
       "href": "https://www.urvinnslusjodur.is/framleidendaabyrgd/voruflokkar/raftaeki"
      },
      {
       "t": " · "
      },
      {
       "t": "skatturinn.is",
       "href": "https://www.skatturinn.is/fagadilar/tollamal/hugbunadarhus/tilkynningar-til-hugbunadarhusa/breytingar-a-tollskra-adflutningsgjoldum-og-fleira-sem-tekur-gildi-1.-januar-2026"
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
       "href": "https://ilga.gov/Documents/legislation/ilcs/documents/041501510K1-5.htm"
      },
      {
       "t": " · "
      },
      {
       "t": "ilga.gov",
       "href": "https://ilga.gov/Documents/legislation/ilcs/documents/041501510K1-83.htm"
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
       "t": "andamannicobar.gov.in",
       "href": "https://andamannicobar.gov.in/admin-pannel/pressupload/1780374771_The%20E-Waste%28Management%29%20Rules-2022.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "eprewaste.cpcb.gov.in",
       "href": "https://eprewaste.cpcb.gov.in/assets/PDF/EC-Guidelines-under-E-Waste-Management-Rules-2022-25.08.25.pdf.pdf"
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
       "t": "in.gov",
       "href": "https://www.in.gov/idem/recycle/indiana-e-cycle/"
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
       "t": "setkab.go.id",
       "href": "https://setkab.go.id/inilah-pp-27-2020-tentang-pengelolaan-sampah-spesifik/"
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
       "t": "irishstatutebook.ie",
       "href": "https://www.irishstatutebook.ie/"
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
       "t": "he.wikisource.org",
       "href": "https://he.wikisource.org/wiki/חוק_לטיפול_סביבתי_בציוד_חשמלי_ואלקטרוני_ובסוללות"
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
       "href": "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2014-03-14;49"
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
       "href": "https://laws.e-gov.go.jp/law/410CO0000000378"
      },
      {
       "t": " · "
      },
      {
       "t": "laws.e-gov.go.jp",
       "href": "https://laws.e-gov.go.jp/law/403CO0000000327"
      },
      {
       "t": " · "
      },
      {
       "t": "laws.e-gov.go.jp",
       "href": "https://laws.e-gov.go.jp/law/425CO0000000045"
      }
     ]
    ],
    [
     [
      {
       "t": "Kansas",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "kssos.org",
       "href": "https://kssos.org/publications/sessionlaws/2026/Chapter-99-HB-2700.html"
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
       "href": "https://nema.go.ke/wp-content/uploads/2025/11/ELECTRICAL-AND-ELECTRONIC-WASTE-MANAGEMENT-REGULATIONS-2025-FOR-PUBLICATION-min.pdf"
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
       "href": "https://likumi.lv/"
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
       "t": "e-seimas.lrs.lt",
       "href": "https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/TAIS.241701/asr"
      },
      {
       "t": " · "
      },
      {
       "t": "e-seimas.lrs.lt",
       "href": "https://e-seimas.lrs.lt/portal/legalAct/lt/TAD/TAIS.2493/asr"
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
       "t": "Maine",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "legislature.maine.gov",
       "href": "https://legislature.maine.gov/statutes/38/title38sec1610.html"
      }
     ]
    ],
    [
     [
      {
       "t": "Malaysia",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "doe.gov.my",
       "href": "https://www.doe.gov.my/wp-content/uploads/2021/08/Environmental_Quality_Scheduled_Wastes_Regulations_2005_-_P.U.A_294-2005.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "ewaste.doe.gov.my",
       "href": "https://ewaste.doe.gov.my/faq/"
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
       "href": "https://legislation.mt/eli/ln/2026/163/eng"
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
       "t": "recyclemy-assets.com",
       "href": "https://www.recyclemy-assets.com/1780319839-epra-mb-obligated-products-definitions-june-2026.pdf"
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
       "href": "https://mgaleg.maryland.gov/mgawebsite/Laws/StatuteText?article=gen&section=9-1728&enactments=false"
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
       "t": "gob.mx",
       "href": "https://www.gob.mx/cms/uploads/attachment/file/774044/Criterios_SEMARNAT-07-029_y_RAEE_07.10.22.pdf"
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
       "href": "https://www.legislature.mi.gov/Laws/MCL?objectName=mcl-324-17303"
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
       "href": "https://www.revisor.mn.gov/statutes/cite/115A.1314"
      },
      {
       "t": " · "
      },
      {
       "t": "revisor.mn.gov",
       "href": "https://www.revisor.mn.gov/statutes/cite/115A.9565"
      },
      {
       "t": " · "
      },
      {
       "t": "revisor.mn.gov",
       "href": "https://www.revisor.mn.gov/statutes/cite/325E.72"
      }
     ]
    ],
    [
     [
      {
       "t": "Missouri",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "revisor.mo.gov",
       "href": "https://revisor.mo.gov/main/OneSection.aspx?section=260.1053"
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
       "href": "https://faolex.fao.org/docs/pdf/mol178565.pdf"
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
       "t": "Netherlands",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "zoek.officielebekendmakingen.nl",
       "href": "https://zoek.officielebekendmakingen.nl/stcrt-2026-23305.html"
      },
      {
       "t": " · "
      },
      {
       "t": "zoek.officielebekendmakingen.nl",
       "href": "https://zoek.officielebekendmakingen.nl/stb-2026-339.html"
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
       "t": "New Hampshire",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "gc.nh.gov",
       "href": "https://gc.nh.gov/rsa/html/X/149-M/149-M-27.htm"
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
       "href": "https://pub.njleg.gov/bills/2016/PL16/87_.HTM"
      },
      {
       "t": " · "
      },
      {
       "t": "nj.gov",
       "href": "https://www.nj.gov/dep/dshw/ewaste/legislation.html"
      },
      {
       "t": " · "
      },
      {
       "t": "pub.njleg.gov",
       "href": "https://pub.njleg.gov/Bills/2024/AL25/211_.HTM"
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
       "href": "https://www.epa.nsw.gov.au/news/epamedia/260921-nsw-leads-australia-with-new-solar-panel-recycling-mandate"
      },
      {
       "t": " · "
      },
      {
       "t": "epa.nsw.gov.au",
       "href": "https://www.epa.nsw.gov.au/Your-environment/Recycling-and-reuse/warr-strategy/product-stewardship-schemes/batteries"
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
       "href": "https://www.nysenate.gov/legislation/laws/ENV/27-2601"
      },
      {
       "t": " · "
      },
      {
       "t": "nysenate.gov",
       "href": "https://www.nysenate.gov/legislation/laws/GBS/399-NN"
      },
      {
       "t": " · "
      },
      {
       "t": "nysenate.gov",
       "href": "https://www.nysenate.gov/legislation/bills/2025/A3058"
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
       "t": "gazette.govt.nz",
       "href": "https://gazette.govt.nz/notice/id/2020-go3343"
      }
     ]
    ],
    [
     [
      {
       "t": "Newfoundland and Labrador",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "recyclemy-assets.com",
       "href": "https://www.recyclemy-assets.com/1780319839-epra-nl-obligated-products-definitions-june-2026.pdf"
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
       "href": "https://faolex.fao.org/docs/pdf/nig225823.pdf"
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
       "href": "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_130A/GS_130A-309.134.html"
      },
      {
       "t": " · "
      },
      {
       "t": "ncleg.gov",
       "href": "https://www.ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_130A/GS_130A-309.135.html"
      },
      {
       "t": " · "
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
       "t": "North Macedonia",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/mac209472.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Northwest Territories",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/nwt154481.pdf"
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
       "href": "https://lovdata.no/dokument/SF/forskrift/2004-06-01-930/KAPITTEL_1"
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
       "t": "recyclemy-assets.com",
       "href": "https://www.recyclemy-assets.com/1780319839-epra-ns-obligated-products-definitions-june-2026.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Oklahoma",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "oklahoma.gov",
       "href": "https://oklahoma.gov/deq/divisions/land-protection/sust-materials-management/recycling/electronics-recycling/ocera.html"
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
       "t": "rpra.ca",
       "href": "https://rpra.ca/programs/ittav/"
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
       "href": "https://olis.oregonlegislature.gov/liz/2023R1/Downloads/MeasureDocument/HB3220/Enrolled"
      },
      {
       "t": " · "
      },
      {
       "t": "olis.oregonlegislature.gov",
       "href": "https://olis.oregonlegislature.gov/liz/2024R1/Downloads/MeasureDocument/SB1596/Enrolled"
      }
     ]
    ],
    [
     [
      {
       "t": "Pennsylvania",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "palegis.us",
       "href": "https://www.palegis.us/statutes/unconsolidated/law-information/view-statute?txtType=PDF&SessYr=2010&ActNum=0108.&SessInd=0"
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
       "t": "gob.pe",
       "href": "https://www.gob.pe/institucion/minam/informes-publicaciones/1503643-regimen-especial-de-gestion-y-manejo-de-residuos-de-aparatos-electricos-y-electronicos"
      },
      {
       "t": " · "
      },
      {
       "t": "cdn.www.gob.pe",
       "href": "https://cdn.www.gob.pe/uploads/document/file/7911255/6660193-proyecto-decreto-supremo-aprueba-regimen-especial-gestion-y-manejo-de-residuos-de-aparatos-electricos-y-electronicos-raee.pdf"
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
       "t": "emb.gov.ph",
       "href": "https://www.emb.gov.ph/wp-content/uploads/2018/06/dao-2013-22.pdf"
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
       "href": "https://api.sejm.gov.pl/eli/acts/DU/2015/1688/text.pdf"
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
       "t": "Prince Edward Island",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "recyclemy-assets.com",
       "href": "https://www.recyclemy-assets.com/1780319839-epra-pei-obligated-products-definitions-june-2026.pdf"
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
       "href": "https://www.legisquebec.gouv.qc.ca/en/document/cr/Q-2,%20r.%2040.1"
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
       "href": "https://webserver.rilegislature.gov/Statutes/TITLE23/23-24.10/23-24.10-3.htm"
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
       "t": "eur-lex.europa.eu",
       "href": "https://eur-lex.europa.eu/legal-content/EN/NIM/?uri=CELEX:32012L0019"
      },
      {
       "t": " · "
      },
      {
       "t": "ecotic.ro",
       "href": "https://www.ecotic.ro/wp-content/uploads/2026/06/OUG-196.pdf"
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
       "t": "rwandalii.org",
       "href": "https://rwandalii.org/akn/rw/officialGazette/government-gazette/2018-07-30/31/mul@2018-07-30"
      },
      {
       "t": " · "
      },
      {
       "t": "rura.rw",
       "href": "https://www.rura.rw/fileadmin/Documents/ICT/Laws/Draft_regulation_for_the_management_of_waste_from_electrical_and_electronic_equipment_.pdf"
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
       "t": "recyclemy-assets.com",
       "href": "https://www.recyclemy-assets.com/1780319839-epra-sk-obligated-products-definitions-june-2026.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "recyclemyelectronics.ca",
       "href": "https://recyclemyelectronics.ca/sk/product-definitions-and-ehf"
      },
      {
       "t": " · "
      },
      {
       "t": "publications.saskatchewan.ca",
       "href": "https://publications.saskatchewan.ca/api/v1/products/127046/formats/149688/download"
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
       "t": "uqn.gov.sa",
       "href": "https://www.uqn.gov.sa/details?p=18289"
      },
      {
       "t": " · "
      },
      {
       "t": "saso.gov.sa",
       "href": "https://saso.gov.sa/en/Laws-And-Regulations/Technical_regulations/Documents/TR-Restriction-of-hazardous-Substance-in-Electrical-and-Electronic-Equipment-V2.pdf"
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
       "href": "https://www.paragraf.rs/propisi/zakon-o-naknadama-za-koriscenje-javnih-dobara.html"
      },
      {
       "t": " · "
      },
      {
       "t": "paragraf.rs",
       "href": "https://www.paragraf.rs/propisi/zakon_o_upravljanju_otpadom.html"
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
       "href": "https://www.nea.gov.sg/service-and-information/waste-management/waste-minimisation-recycling/epr-system"
      },
      {
       "t": " · "
      },
      {
       "t": "nea.gov.sg",
       "href": "https://www.nea.gov.sg/media/news/news/index/new-nationwide-e-waste-management-system-kicks-in-on-1-july-2021"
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
       "t": "uradni-list.si",
       "href": "https://www.uradni-list.si/glasilo-uradni-list-rs/vsebina/2025-01-3096/sklep-o-dolocitvi-delezev-izpolnjevanja-obveznosti-za-katere-morajo-proizvajalci-elektricne-in-elektronske-opreme-za-leto-2025-zagotoviti-zbiranje-in-obdelavo-odpadne-elektricne-in-elektronske-opreme"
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
       "href": "https://www.gov.za/sites/default/files/gcis_document/202011/43880gon1185.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "gov.za",
       "href": "https://www.gov.za/sites/default/files/gcis_document/202011/43881gon1186.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "gov.za",
       "href": "https://www.gov.za/sites/default/files/gcis_document/202011/43879gon1184.pdf"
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
       "href": "https://www.legislation.sa.gov.au/_legislation-documents/lz/c/pol/environment-protection-waste-to-resources-policy-2010/current/2010.-.un.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "South Carolina",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "scstatehouse.gov",
       "href": "https://www.scstatehouse.gov/code/t48c060.php"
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
       "href": "https://www.law.go.kr/LSW/lsInfoP.do?lsNm=전기ㆍ전자제품및자동차의자원순환에관한법률시행령"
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
       "href": "https://www.boe.es/buscar/act.php?id=BOE-A-2015-1762"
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
       "href": "https://www.documents.gov.lk/view/bill/2026/5/32-2026_E.pdf"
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
       "href": "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/forordning-20221276-om-producentansvar-for_sfs-2022-1276/"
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
       "href": "https://www.newsd.admin.ch/newsd/message/attachments/68588.pdf"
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
       "t": "rootlaw.com.tw",
       "href": "https://www.rootlaw.com.tw/Attach/L-Doc/A040300061024100-1150805-1000-001.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Tanzania",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/tan215574.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "tanzlii.org",
       "href": "https://tanzlii.org/en/akn/tz/act/gn/2024/886/eng@2024-11-01"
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
       "t": "capitol.texas.gov",
       "href": "https://capitol.texas.gov/tlodocs/80R/billtext/html/HB02714F.htm"
      },
      {
       "t": " · "
      },
      {
       "t": "capitol.texas.gov",
       "href": "https://capitol.texas.gov/tlodocs/82R/billtext/html/SB00329F.htm"
      },
      {
       "t": " · "
      },
      {
       "t": "capitol.texas.gov",
       "href": "https://capitol.texas.gov/tlodocs/89R/billtext/html/HB03229F.htm"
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
       "href": "https://www.onep.go.th/?p=101017"
      },
      {
       "t": " · "
      },
      {
       "t": "pcd.go.th",
       "href": "https://www.pcd.go.th/wp-content/uploads/2021/04/pcdnew-2021-04-23_03-20-34_060056.pdf"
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
       "href": "https://www.resmigazete.gov.tr/eskiler/2022/12/20221226-1.htm"
      },
      {
       "t": " · "
      },
      {
       "t": "webdosya.csb.gov.tr",
       "href": "https://webdosya.csb.gov.tr/v2/cygm/2025/12/TBL-33123gekap-20261-2-20251230105416.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "resmigazete.gov.tr",
       "href": "https://www.resmigazete.gov.tr/eskiler/2022/12/20221226-2.htm"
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
       "t": "Ukraine",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "me.gov.ua",
       "href": "https://me.gov.ua/Documents/Print/b6e9aba5-4a9f-4ae0-a565-71ee71d5f7ce?lang=uk-UA"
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
       "t": "uaelegislation.gov.ae",
       "href": "https://uaelegislation.gov.ae/en/legislations/3201"
      },
      {
       "t": " · "
      },
      {
       "t": "ead.gov.ae",
       "href": "https://www.ead.gov.ae/-/media/Project/EAD/EAD/Documents/Waste-managements/3-Circulars/Recycling-of-Waste-Electronics-and-Electrical-Equipment-WEEE-in-the-Emirate-of-Abu-Dhabi.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "tadweer.ae",
       "href": "https://www.tadweer.ae/media/moccae-collaborates-with-tadweer-group-to-launch-pilot-project-for-managing-targeted-product-waste"
      }
     ]
    ],
    [
     [
      {
       "t": "United Kingdom",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "legislation.gov.uk",
       "href": "https://www.legislation.gov.uk/uksi/2013/3113/contents"
      },
      {
       "t": " · "
      },
      {
       "t": "legislation.gov.uk",
       "href": "https://www.legislation.gov.uk/uksi/2025/910/made"
      },
      {
       "t": " · "
      },
      {
       "t": "gov.uk",
       "href": "https://www.gov.uk/government/consultations/electrical-waste-reforming-the-producer-responsibility-system/outcome/summary-of-responses-and-government-response"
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
       "t": "acquisition.gov",
       "href": "https://www.acquisition.gov/far/part-23"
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
       "href": "https://www.impo.com.uy/bases/decretos-reglamento/292-2024"
      }
     ]
    ],
    [
     [
      {
       "t": "Utah",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "le.utah.gov",
       "href": "https://le.utah.gov/xcode/Title19/Chapter6/C19-6-S1202_2025050720250507.html"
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
       "href": "https://legislature.vermont.gov/statutes/section/10/166/07551"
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
       "t": "legislation.vic.gov.au",
       "href": "https://www.legislation.vic.gov.au/in-force/statutory-rules/environment-protection-regulations-2021/011"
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
       "t": "law.lis.virginia.gov",
       "href": "https://law.lis.virginia.gov/vacode/title10.1/chapter14/section10.1-1425.27/"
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
       "href": "https://app.leg.wa.gov/RCW/default.aspx?cite=70A.500.020"
      },
      {
       "t": " · "
      },
      {
       "t": "app.leg.wa.gov",
       "href": "https://app.leg.wa.gov/RCW/default.aspx?cite=70A.510&full=true"
      },
      {
       "t": " · "
      },
      {
       "t": "lawfilesext.leg.wa.gov",
       "href": "https://lawfilesext.leg.wa.gov/Biennium/2025-26/Htm/Bill%20Reports/House/1483-S.E%20HBR%20FBR%2025.htm"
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
       "href": "https://code.wvlegislature.gov/22-15A-25/"
      },
      {
       "t": " · "
      },
      {
       "t": "code.wvlegislature.gov",
       "href": "https://code.wvlegislature.gov/22-15A-22/"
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
       "t": "legislation.wa.gov.au",
       "href": "https://www.legislation.wa.gov.au/legislation/prod/filestore.nsf/FileURL/mrdoc_47040.pdf/$FILE/Waste%20Avoidance%20and%20Resource%20Recovery%20%28e-waste%29%20Regulations%202024%20-%20%5B00-00-00%5D.pdf"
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
       "href": "https://docs.legis.wisconsin.gov/statutes/statutes/287/ii/17"
      },
      {
       "t": " · "
      },
      {
       "t": "docs.legis.wisconsin.gov",
       "href": "https://docs.legis.wisconsin.gov/statutes/statutes/287"
      }
     ]
    ],
    [
     [
      {
       "t": "Yukon",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/yu134406.pdf"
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
      },
      {
       "t": " · "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/zam225022.pdf"
      }
     ]
    ]
   ]
  }
 ]
};
