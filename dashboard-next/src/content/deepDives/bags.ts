// The carryout bags deep dive, rerun on Dec 10, 2026 under docs/deep-dive-process.md (200 jurisdictions) and
// reorganized by region on Dec 14, 2026 with every jurisdiction checked, how producers comply and end-of-life rules.
// Written from tmp/deep_dive/bags3/bags_v3.md (built by tmp/deep_dive/builders/bags_v3.py); figures are drawn by components/deepDive/figures.
// Inline runs: t = text, b = bold, href = link.
import type { DeepDive } from './types';
import { BAGS_META } from './meta';

export const BAGS: DeepDive = {
 ...BAGS_META,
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
     "t": "155 of the 200 markets we checked regulate carryout bags. The US is the outlier: 18 of 50 states. Recycled kraft paper is legal for takeout almost everywhere; the UAE and Quezon City ban single-use paper bags too."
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
       "t": "Every African market we tracked has a bag rule on the books, full or partial.",
       "b": 1
      },
      {
       "t": " All 23 do, and Kenya, Rwanda, Tanzania, Ethiopia and Morocco ban plastic bags at any thickness. The UAE and three Australian states ban them at any thickness too."
      }
     ]
    ],
    [
     [
      {
       "t": "The UAE banned paper too.",
       "b": 1
      },
      {
       "t": " Single-use bags of any material have been banned since Jan 1, 2026, and Dubai's rule names restaurants and delivery. Oman reaches restaurants on Jul 1, 2027."
      }
     ]
    ],
    [
     [
      {
       "t": "Thick \"reusable\" film is now banned too.",
       "b": 1
      },
      {
       "t": " California ended it at checkout on Jan 1, 2026, and Oregon follows on Jan 1, 2027, restaurants included. Canada, Western Australia, South Australia and the ACT already ban it."
      }
     ]
    ],
    [
     [
      {
       "t": "Who keeps the money is the operational issue.",
       "b": 1
      },
      {
       "t": " Ireland, Northern Ireland, Greece, Poland, Portugal, Peru, Colombia, Ecuador and Türkiye make the outlet collect a per-bag levy for the state. Elsewhere the store keeps the charge as a price floor."
      }
     ]
    ],
    [
     [
      {
       "t": "Restaurant coverage varies, and it decides the exposure.",
       "b": 1
      },
      {
       "t": " New York, California, Colorado, Delaware, Israel and Singapore leave restaurant takeout out. Oregon, Washington, Vermont, Canada's provinces, China, Dubai and Peru name it."
      }
     ]
    ],
    [
     [
      {
       "t": "Compostable bags help only where required.",
       "b": 1
      },
      {
       "t": " Italy, Spain, Uruguay and Mexico City require them. New South Wales, Victoria, Western Australia, New Zealand, British Columbia and the UAE ban them as plastic."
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
     "t": "We checked 200 jurisdictions. A rule on carryout bags applies in 108 and partly applies in 47. We found no rule in 43, and couldn't confirm 2 (Bolivia and Lebanon)."
    }
   ]
  },
  {
   "k": "figure",
   "figure": "bag-coverage",
   "caption": "Atlas Circular coverage sweep, Dec 10, 2026 · 200 jurisdictions, 484 rules"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "A jurisdiction counts as \"in part\" when a rule reaches only some bags or some sellers (one city or province, large stores only, a proposal not yet in force). Research went to the blind spots first and was done in the local language at the gazette, ministry and tax authority."
    }
   ]
  },
  {
   "k": "h",
   "level": 2,
   "text": "What counts as a bag"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Laws sort bags by thickness, handles, material and reuse, not by what they carry. No single film gauge is legal everywhere. And in about 40 countries, states and cities, plastic carry bags are banned at any thickness, so the gauge doesn't matter there."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Three definitions decide most of a restaurant's exposure:"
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
       "t": "The prepared-food carve-out.",
       "b": 1
      },
      {
       "t": " New York, New Jersey, Rhode Island and the UK nations exempt a bag that holds only unwrapped or made-to-order food; Northern Ireland exempts hot food. A bag holding boxed or wrapped meals usually doesn't qualify."
      }
     ]
    ],
    [
     [
      {
       "t": "The small paper sack.",
       "b": 1
      },
      {
       "t": " Vermont and Colorado leave paper of 30 lb basis weight or less outside the law. Washington needs no charge on paper bags under 882 cubic inches, and British Columbia exempts drive-through paper bags from its fee."
      }
     ]
    ],
    [
     [
      {
       "t": "What \"reusable\" means.",
       "b": 1
      },
      {
       "t": " It is 125 uses carrying 22 lb in New York, Colorado and Colombia; 100 uses or washes in Canada, British Columbia and the Atlantic provinces; 75 in Maine; 20 in Wallonia; 15 in Peru. Non-woven PP bags need 60 g/m² in India and Uruguay and 90 g/m² with sewn seams in three Australian states."
      }
     ]
    ]
   ]
  },
  {
   "k": "figure",
   "figure": "bag-thickness",
   "caption": "Atlas Circular coverage sweep, Dec 10, 2026 · thresholds from each market's bag law"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "A 60 µm bag clears every line up to Jamaica's, but fails in New Zealand, Albania, Punjab, the New England states and India."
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
         "t": "Format"
        }
       ]
      ],
      [
       [
        {
         "t": "Typical material"
        }
       ]
      ],
      [
       [
        {
         "t": "How laws treat it"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Thin checkout bag"
        }
       ]
      ],
      [
       [
        {
         "t": "HDPE film under 50 µm"
        }
       ]
      ],
      [
       [
        {
         "t": "The EU's \"lightweight\" bag and the target of nearly every ban and charge worldwide"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Thick film bag sold as reusable"
        }
       ]
      ],
      [
       [
        {
         "t": "LDPE, 50 to 102 µm (2 to 4 mil)"
        }
       ]
      ],
      [
       [
        {
         "t": "Allowed as reusable in Connecticut, Maine, Rhode Island and Queensland (with 80% recycled content). Banned at any thickness in California, New York, New Jersey, Delaware, Vermont, Oregon from 2027, Western Australia, South Australia, the ACT, Canada and much of Africa"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Very lightweight bag"
        }
       ]
      ],
      [
       [
        {
         "t": "Film under 15 µm"
        }
       ]
      ],
      [
       [
        {
         "t": "Allowed for hygiene or loose food in the EU; banned for other uses from Jan 1, 2030"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Paper carryout bag"
        }
       ]
      ],
      [
       [
        {
         "t": "Kraft paper"
        }
       ]
      ],
      [
       [
        {
         "t": "Legal almost everywhere, but charged in a growing list (Denmark, Portugal, Luxembourg, Iceland, Scotland, Wales, Northern Ireland, US states). Banned as single-use in the UAE since 2026, in Dubai since 2024 and in Quezon City"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Fabric or non-woven bag"
        }
       ]
      ],
      [
       [
        {
         "t": "Non-woven PP, cotton, PET"
        }
       ]
      ],
      [
       [
        {
         "t": "The reusable default under most bans; some laws set a minimum weight or a wash test"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Compostable film bag"
        }
       ]
      ],
      [
       [
        {
         "t": "PBAT, PLA, starch blends"
        }
       ]
      ],
      [
       [
        {
         "t": "Required in Italy, Spain (lightweight bags), Uruguay, Mexico City and Brasília. Banned as plastic in NSW, Victoria, Western Australia, New Zealand, British Columbia, Nova Scotia, Honolulu, Jamaica, Samoa and the UAE"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Oxo-degradable bag"
        }
       ]
      ],
      [
       [
        {
         "t": "Film with additives"
        }
       ]
      ],
      [
       [
        {
         "t": "Banned in the EU, Ecuador, Tunisia, Albania, Georgia, Ukraine, New Zealand and Türkiye (from 2028); required in Saudi Arabia"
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
     "t": "A mil is a thousandth of an inch (25.4 µm). US laws use mils; most others use microns."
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
     "t": "Bans at any thickness reach 9 of 23 African markets, the UAE and three Australian states. Europe and the richer Asian markets mostly charge for bags instead. The US is the outlier: 11 states ban bags and 21 stop their cities from acting."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Each region opens with its main rules, then lists every jurisdiction checked. \"Rule applies\" says whether a rule reaches carryout bags there; \"Reaches takeout\" whether it reaches restaurants, takeout or delivery; \"What applies\" names the rules by type; \"Next dated step\" is the next date a rule sets; \"Source\" links the law or official page behind the row."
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
     "t": "The US leaves bags to states and cities. Eleven states ban plastic carryout bags, and 21 stop their cities from acting. Restaurant takeout is the dividing line: most states with a law cover it, but California, New York, Colorado and Delaware leave it out."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "US states with a statewide bag law",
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
         "t": "Rule"
        }
       ]
      ],
      [
       [
        {
         "t": "What's banned or required"
        }
       ]
      ],
      [
       [
        {
         "t": "Takeout"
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
         "t": "California"
        }
       ]
      ],
      [
       [
        {
         "t": "SB 1053 (2024)",
         "href": "https://calrecycle.ca.gov/plastics/bagrequirements/"
        }
       ]
      ],
      [
       [
        {
         "t": "Covered stores may give only recycled paper bags, curbside and delivery included; 50% recycled content from 2028"
        }
       ]
      ],
      [
       [
        {
         "t": "No: grocery, pharmacy and large convenience stores only"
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
         "t": "Colorado"
        }
       ]
      ],
      [
       [
        {
         "t": "HB21-1162",
         "href": "https://content.leg.colorado.gov/sites/default/files/documents/2021A/bills/2021a_1162_enr.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Single-use plastic bags in stores"
        }
       ]
      ],
      [
       [
        {
         "t": "No: restaurants serving individual portions are exempt"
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
         "t": "Connecticut"
        }
       ]
      ],
      [
       [
        {
         "t": "CGS 22a-246a",
         "href": "https://codes.findlaw.com/ct/title-22a-environmental-protection/ct-gen-st-sect-22a-246a/"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic checkout bags under 4 mil"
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
         "t": "Delaware"
        }
       ]
      ],
      [
       [
        {
         "t": "7 Del. C. 6099A",
         "href": "https://delcode.delaware.gov/title7/c060/sc09/index.html"
        }
       ]
      ],
      [
       [
        {
         "t": "All film carryout bags; reusables must be washable fabric"
        }
       ]
      ],
      [
       [
        {
         "t": "No: \"store\" excludes restaurants"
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
         "t": "Maine"
        }
       ]
      ],
      [
       [
        {
         "t": "38 MRSA 1611",
         "href": "https://legislature.maine.gov/statutes/38/title38sec1611.html"
        }
       ]
      ],
      [
       [
        {
         "t": "Bags other than recycled paper or reusable (plastic at least 4 mil)"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes; restaurants exempt from the 5¢ fee"
        }
       ]
      ],
      [
       [
        {
         "t": "Apr 22, 2020"
        }
       ]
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
         "t": "P.L. 2020, c. 117",
         "href": "https://pub.njleg.state.nj.us/Bills/2020/PL20/117_.PDF"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic bags at any thickness; paper too in grocery stores of 2,500 sq ft or more"
        }
       ]
      ],
      [
       [
        {
         "t": "Partly: bags only for food prepared to order are exempt"
        }
       ]
      ],
      [
       [
        {
         "t": "May 4, 2022"
        }
       ]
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
         "t": "ECL 27-2801",
         "href": "https://dec.ny.gov/environmental-protection/recycling-composting/bag-waste-reduction-law"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic carryout bags at any thickness"
        }
       ]
      ],
      [
       [
        {
         "t": "No: restaurant takeout and delivery bags are exempt"
        }
       ]
      ],
      [
       [
        {
         "t": "Mar 1, 2020"
        }
       ]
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
         "t": "SB 551 (2025)",
         "href": "https://apps.oregonlegislature.gov/liz/2025R1/Downloads/MeasureDocument/SB551/Enrolled"
        }
       ]
      ],
      [
       [
        {
         "t": "Today single-use bags; from 2027 only recycled paper (40% recycled), reusable bags included in the ban"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes; restaurants may give paper free"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027 step"
        }
       ]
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
         "t": "RIGL 23-19.18",
         "href": "https://webserver.rilegislature.gov/Statutes/TITLE23/23-19.18/23-19.18-2.htm"
        }
       ]
      ],
      [
       [
        {
         "t": "Only reusable (plastic at least 4 mil) or recyclable paper bags; no plastic bags for delivery"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes; restaurant paper bags skip the paper spec"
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
         "t": "Vermont"
        }
       ]
      ],
      [
       [
        {
         "t": "10 VSA 6692",
         "href": "https://legislature.vermont.gov/statutes/section/10/159/06692"
        }
       ]
      ],
      [
       [
        {
         "t": "Single-use plastic carryout bags"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes, food service named"
        }
       ]
      ],
      [
       [
        {
         "t": "Jul 1, 2020"
        }
       ]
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
         "t": "RCW 70A.530",
         "href": "https://ecology.wa.gov/bag-ban"
        }
       ]
      ],
      [
       [
        {
         "t": "Single-use plastic bags; film reusables 2.25 mil and 40% recycled, rising to 4 mil"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes, takeout and delivery included"
        }
       ]
      ],
      [
       [
        {
         "t": "2021; 4 mil Jan 1, 2028"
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
     "t": "Cities and counties that matter to a chain",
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
         "t": "Place"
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
         "t": "Takeout"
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
         "t": "Chicago"
        }
       ]
      ],
      [
       [
        {
         "t": "15¢ tax on every paper or plastic checkout bag, store keeps 1¢ ("
        },
        {
         "t": "secondary",
         "href": "https://taxnews.ey.com/news/2026-0384-chicago-fy26-budget-bill-increases-various-taxes-creates-new-social-media-amusement-tax"
        },
        {
         "t": ")"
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
         "t": "San Francisco"
        }
       ]
      ],
      [
       [
        {
         "t": "25¢ minimum on every compliant checkout bag",
         "href": "https://www.sfenvironment.org/zero-waste-restaurants-and-cafes"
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
         "t": "Jul 1, 2020"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Honolulu"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic bags banned, compostable included",
         "href": "https://www.honolulu.gov/env/ref/plastic-bag-ban/"
        },
        {
         "t": "; 15¢ on other bags"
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
         "t": "2021"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Philadelphia"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic bags of any thickness",
         "href": "https://www.phila.gov/programs/plastic-bag-ban/frequently-asked-questions/"
        },
        {
         "t": "; paper needs 40% recycled"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes, restaurants and delivery named"
        }
       ]
      ],
      [
       [
        {
         "t": "Oct 1, 2021"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Boston"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic bags banned",
         "href": "https://boston.gov/departments/environment/understanding-plastic-bag-ordinance"
        },
        {
         "t": "; 5¢ on others"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes, restaurants named"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 14, 2018"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Montgomery County, MD"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic bags banned",
         "href": "https://montgomerycountymd.gov/bag/retailers.html"
        },
        {
         "t": "; 10¢ tax on paper"
        }
       ]
      ],
      [
       [
        {
         "t": "No: restaurant paper bags exempt"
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
         "t": "Baltimore"
        }
       ]
      ],
      [
       [
        {
         "t": "5¢ surcharge on every bag",
         "href": "https://codes.baltimorecity.gov/us/md/cities/baltimore/code/28/32-3"
        },
        {
         "t": ", plastic banned"
        }
       ]
      ],
      [
       [
        {
         "t": "Likely yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Oct 1, 2021"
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
     "t": "Massachusetts' statewide ban and 10¢ paper fee passed the Senate on Apr 15, 2026 and awaits the House. The 21 states that bar local bag rules are Arizona, Arkansas, Florida, Idaho, Indiana, Iowa, Michigan, Minnesota (bans only), Mississippi, Missouri, Montana, Nebraska, North Carolina, North Dakota, Ohio (fees only), Oklahoma, South Dakota, Tennessee, Texas (by court ruling), West Virginia and Wisconsin."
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
         "t": "Rule applies"
        }
       ]
      ],
      [
       [
        {
         "t": "Reaches takeout"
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
         "t": " SB 1053 carryout bag prohibition · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Recycled paper bag minimum price; San Francisco checkout bag charge · "
        },
        {
         "t": "Recycled content:",
         "b": 1
        },
        {
         "t": " Recycled paper bag content and labeling"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2028: 50% postconsumer minimum starts"
        }
       ]
      ],
      [
       [
        {
         "t": "calrecycle.ca.gov",
         "href": "https://calrecycle.ca.gov/plastics/bagrequirements/"
        },
        {
         "t": " · "
        },
        {
         "t": "sfenvironment.org",
         "href": "https://www.sfenvironment.org/zero-waste-restaurants-and-cafes"
        }
       ]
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
         "t": " Plastic Pollution Reduction Act · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Carryout bag fee; Denver disposable bag fee · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " CAA Colorado 2027 dues: kraft paper; CAA Colorado 2027 dues: HDPE/LDPE film · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Reusable carryout bag definition"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: program year 2027 dues"
        }
       ]
      ],
      [
       [
        {
         "t": "content.leg.colorado.gov",
         "href": "https://content.leg.colorado.gov/sites/default/files/documents/2021A/bills/2021a_1162_enr.pdf"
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
         "t": " Single-use checkout bag ban · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " 4-mil reusable threshold"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "codes.findlaw.com",
         "href": "https://codes.findlaw.com/ct/title-22a-environmental-protection/ct-gen-st-sect-22a-246a/"
        }
       ]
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
         "t": "No"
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
         "t": " Plastic carryout bag ban · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Reusable bag definition and film take-back"
        }
       ]
      ],
      [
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
         "href": "https://delcode.delaware.gov/title7/c060/sc09/index.html"
        }
       ]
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
         "t": " Anacostia River Clean Up and Protection Act bag fee · "
        },
        {
         "t": "Recycled content:",
         "b": 1
        },
        {
         "t": " Bag material requirements"
        }
       ]
      ],
      [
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
         "href": "https://code.dccouncil.gov/us/dc/council/code/sections/8-102.03"
        },
        {
         "t": " · "
        },
        {
         "t": "code.dccouncil.gov",
         "href": "https://code.dccouncil.gov/us/dc/council/code/sections/8-102.02"
        }
       ]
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
         "t": " Honolulu plastic bag ban · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Honolulu bag charge"
        }
       ]
      ],
      [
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
         "href": "https://www.honolulu.gov/env/ref/plastic-bag-ban/"
        }
       ]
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
         "t": "In part"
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
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Chicago Checkout Bag Tax"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "taxnews.ey.com",
         "href": "https://taxnews.ey.com/news/2026-0384-chicago-fy26-budget-bill-increases-various-taxes-creates-new-social-media-amusement-tax"
        }
       ]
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
         "t": " Single-use carry-out bag ban · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Recycled paper/reusable plastic bag fee · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Reusable bag and recycled paper bag standards"
        }
       ]
      ],
      [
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
         "href": "https://legislature.maine.gov/statutes/38/title38sec1611.html"
        }
       ]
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
         "t": " Montgomery County Bring Your Own Bag law; Annapolis plastic bag ban · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Montgomery County bag tax; Baltimore checkout bag surcharge"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "montgomerycountymd.gov",
         "href": "https://montgomerycountymd.gov/bag/retailers.html"
        },
        {
         "t": " · "
        },
        {
         "t": "codes.baltimorecity.gov",
         "href": "https://codes.baltimorecity.gov/us/md/cities/baltimore/code/28/32-3"
        }
       ]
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
         "t": " Boston checkout bag ordinance; Mass Ready Act statewide bag provisions (proposed) · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Boston checkout bag charge"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "boston.gov",
         "href": "https://boston.gov/departments/environment/understanding-plastic-bag-ordinance"
        },
        {
         "t": " · "
        },
        {
         "t": "malegislature.gov",
         "href": "https://malegislature.gov/PressRoom/Detail?pressReleaseId=364"
        }
       ]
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
         "t": " Single-use plastic carryout bag ban; Grocery paper bag ban · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Reusable carryout bag definition"
        }
       ]
      ],
      [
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
         "t": "In part"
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
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Santa Fe reusable bag ordinance · Not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "santafenm.gov",
         "href": "https://www.santafenm.gov/reusable_bag_ordinance"
        }
       ]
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
         "t": " Bag Waste Reduction Act · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Paper carryout bag reduction fee · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Reusable bag definition"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "dec.ny.gov",
         "href": "https://dec.ny.gov/environmental-protection/recycling-composting/bag-waste-reduction-law"
        },
        {
         "t": " · "
        },
        {
         "t": "tax.ny.gov",
         "href": "https://www.tax.ny.gov/pdf/publications/sales/pub718b.pdf"
        }
       ]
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
         "t": " Checkout bag law; SB 551: paper-only checkout bags · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Recycled paper checkout bag minimum charge · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " CAA Oregon 2027 fee: kraft paper; CAA Oregon 2027 fee: HDPE/LDPE film"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 31, 2026: last day before SB 551 amendments operate"
        }
       ]
      ],
      [
       [
        {
         "t": "olis.oregonlegislature.gov",
         "href": "https://olis.oregonlegislature.gov/liz/2025R1/Measures/Overview/SB551"
        },
        {
         "t": " · "
        },
        {
         "t": "apps.oregonlegislature.gov",
         "href": "https://apps.oregonlegislature.gov/liz/2025R1/Downloads/MeasureDocument/SB551/Enrolled"
        }
       ]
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
         "t": " Philadelphia single-use plastic bag ban · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Philadelphia reusable bag standard"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "phila.gov",
         "href": "https://www.phila.gov/programs/plastic-bag-ban/frequently-asked-questions/"
        }
       ]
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
         "t": " Plastic Waste Reduction Act · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Reusable and recyclable paper bag standards"
        }
       ]
      ],
      [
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
         "href": "https://webserver.rilegislature.gov/Statutes/TITLE23/23-19.18/23-19.18-3.htm"
        },
        {
         "t": " · "
        },
        {
         "t": "webserver.rilegislature.gov",
         "href": "https://webserver.rilegislature.gov/Statutes/TITLE23/23-19.18/23-19.18-2.htm"
        }
       ]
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
         "t": " Single-use plastic carryout bag ban · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Recyclable paper carryout bag charge · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Reusable carryout bag definition"
        }
       ]
      ],
      [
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
         "href": "https://legislature.vermont.gov/statutes/section/10/159/06692"
        },
        {
         "t": " · "
        },
        {
         "t": "legislature.vermont.gov",
         "href": "https://legislature.vermont.gov/statutes/section/10/159/06693"
        }
       ]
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
         "t": "No"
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
         "t": " Local disposable plastic bag tax · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " HB 341: bag tax shared with towns"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "tax.virginia.gov",
         "href": "https://www.tax.virginia.gov/disposable-plastic-bag-tax"
        },
        {
         "t": " · "
        },
        {
         "t": "tax.virginia.gov",
         "href": "https://www.tax.virginia.gov/sites/default/files/inline-files/2026-legislative-summary.pdf"
        }
       ]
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
         "t": " Plastic bag ban and bag standards · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Pass-through charge"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 31, 2027: 4c penalty on 4-mil film ends"
        }
       ]
      ],
      [
       [
        {
         "t": "app.leg.wa.gov",
         "href": "https://app.leg.wa.gov/RCW/default.aspx?cite=70A.530&full=true"
        },
        {
         "t": " · "
        },
        {
         "t": "ecology.wa.gov",
         "href": "https://ecology.wa.gov/bag-ban"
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
     "t": "No rule on carryout bags found: Alabama, Alaska, Arizona, Arkansas, Florida, Georgia, Idaho, Indiana, Iowa, Kansas, Kentucky, Louisiana, Michigan, Minnesota, Mississippi, Missouri, Montana, Nebraska, Nevada, New Hampshire, North Carolina, North Dakota, Ohio, Oklahoma, South Carolina, South Dakota, Tennessee, Texas, United States (federal), Utah, West Virginia, Wisconsin, Wyoming."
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
     "t": "Canada bans plastic checkout bags nationally, and the Atlantic provinces and British Columbia add their own rules, takeout bags included. Mexico City bans plastic bags unless compostable, and many Mexican states have bans of their own."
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
         "t": "What's banned or required"
        }
       ]
      ],
      [
       [
        {
         "t": "Takeout"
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
         "t": "SOR/2022-138",
         "href": "https://laws-lois.justice.gc.ca/eng/regulations/SOR-2022-138/FullText.html"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic checkout bags unless they pass a 100-use durability test"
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
         "t": "Sale Dec 20, 2023; export Dec 20, 2025"
        }
       ]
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
         "t": "Single-Use and Plastic Waste Prevention Regulation",
         "href": "https://www2.gov.bc.ca/assets/gov/environment/waste-management/recycling/recycle/shopping_bags_regulation_factsheet.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic bags, compostable included; paper must be 40% recycled and cost at least $0.25, reusables $2"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes; drive-through paper bags exempt from the fee"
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
         "t": "Nova Scotia, PEI, Newfoundland"
        }
       ]
      ],
      [
       [
        {
         "t": "NS Plastic Bags Reduction Act",
         "href": "https://nslegislature.ca/sites/default/files/legc/statutes/plastic%20bags%20reduction.pdf"
        },
        {
         "t": " and equivalents"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic checkout bags, compostable included; NS and PEI name takeout bags"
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
         "t": "2019 to 2020"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Montréal, Edmonton, Regina, Toronto"
        }
       ]
      ],
      [
       [
        {
         "t": "City by-laws"
        }
       ]
      ],
      [
       [
        {
         "t": "Montréal bans all plastic bags; Edmonton charges $0.25 paper and $2 reusable; Toronto must accept customers' bags"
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
         "t": "2022 to 2024"
        }
       ]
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
         "t": "Solid Waste Law art. 25 XI BIS",
         "href": "https://paot.org.mx/centro/leyes/df/pdf/2025/LEY%20DE%20RESIDUOS%20SOLIDOS%20DE%20LA%20CIUDAD%20DE%20MEXICO%2024102025.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic bags at any point of sale unless compostable"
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
         "t": "Jan 1, 2020"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Mexican states"
        }
       ]
      ],
      [
       [
        {
         "t": "Chiapas, Colima, Nuevo León, Puebla, Quintana Roo, Yucatán and others"
        }
       ]
      ],
      [
       [
        {
         "t": "State bans, several naming restaurants"
        }
       ]
      ],
      [
       [
        {
         "t": "Mostly yes"
        }
       ]
      ],
      [
       [
        {
         "t": "Various"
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
     "t": "Mexico has no federal bag rule. A Senate-passed reform from Nov 18, 2021 still sits in the lower house."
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
         "t": "Rule applies"
        }
       ]
      ],
      [
       [
        {
         "t": "Reaches takeout"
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
         "t": " Edmonton Single-use Item Reduction Bylaw: plastic shopping bags · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Edmonton minimum fee on paper shopping bags; Edmonton minimum fee on new reusable shopping bags · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Circular Materials Alberta fee: LDPE/HDPE film carry-out bags; Circular Materials Alberta fee: kraft paper carry-out bags"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: 2027 invoice-year rate 176 cents/kg applies"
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
         "t": "edmonton.ca",
         "href": "https://www.edmonton.ca/programs_services/garbage_waste/single-use-items-business-resources"
        }
       ]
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
         "t": " Single-Use and Plastic Waste Prevention Regulation: plastic shopping… · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " B.C. minimum fee on new paper shopping bags; B.C. minimum fee on new reusable shopping bags · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Recycle BC fee (3 lines) · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " B.C. offer no-bag / own-bag option; record keeping · "
        },
        {
         "t": "Recycled content:",
         "b": 1
        },
        {
         "t": " B.C. paper bag recycled content and labelling · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " B.C. reusable bag standard"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: 2027 invoice-year rate 169 cents/kg applies"
        }
       ]
      ],
      [
       [
        {
         "t": "www2.gov.bc.ca",
         "href": "https://www2.gov.bc.ca/gov/content/environment/waste-management/zero-waste/plastics/business"
        },
        {
         "t": " · "
        },
        {
         "t": "www2.gov.bc.ca",
         "href": "https://www2.gov.bc.ca/assets/gov/environment/waste-management/recycling/recycle/shopping_bags_regulation_factsheet.pdf"
        }
       ]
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
         "t": " Single-use Plastics Prohibition Regulations: checkout bags; Proposed Regulations Amending the Single-use Plastics Prohibition… (proposed) · "
        },
        {
         "t": "Marking:",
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
         "t": "Sep 29, 2027: calendar-2026 data report due"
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
         "t": "gazette.gc.ca",
         "href": "https://gazette.gc.ca/rp-pr/p1/2025/2025-12-20/html/reg1-eng.html"
        }
       ]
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " MMSM / Recycle Manitoba fee (3 lines)"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: 2027 invoice-year rate 79.03 cents/kg applies"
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
         "t": " Senate-approved LGPGIR single-use plastics reform (proposed); Ciudad de México; Chiapas; Colima; 22 more · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Ley General de Economía Circular · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Chiapas: duty to facilitate own reusable bags; Puebla: own bags and reusable bags on offer · "
        },
        {
         "t": "Recycled content:",
         "b": 1
        },
        {
         "t": " Jalisco: NAE-SEMADET-010/2019 carry-bag production standard · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Ciudad de México; Durango; Yucatán"
        }
       ]
      ],
      [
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
         "href": "https://dof.gob.mx/nota_detalle.php?codigo=5778439&fecha=19/01/2026"
        },
        {
         "t": " · "
        },
        {
         "t": "paot.org.mx",
         "href": "https://paot.org.mx/centro/leyes/df/pdf/2026/LEY%20DE%20RESIDUOS%20SOLIDOS%20DE%20LA%20CIUDAD%20DE%20MEXICO%2024_12_2025.pdf"
        }
       ]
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Circular Materials New Brunswick fee (3 lines)"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: 2027 invoice-year rate 195 cents/kg applies"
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
         "t": "Newfoundland and Labrador"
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
         "t": " Plastic Retail Bag Regulations · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " NL reusable retail bag definition"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "assembly.nl.ca",
         "href": "https://www.assembly.nl.ca/Legislation/sr/regulations/rc200001.htm"
        }
       ]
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
         "t": " Plastic Bags Reduction Act · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Circular Materials Nova Scotia fee: LDPE/HDPE film carry-out bags; Circular Materials Nova Scotia fee: kraft paper carry-out bags · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Plastic Bags Reduction Act: own-bag duty and reusable bag definition"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: 2027 invoice-year rate 217 cents/kg applies"
        }
       ]
      ],
      [
       [
        {
         "t": "nslegislature.ca",
         "href": "https://nslegislature.ca/sites/default/files/legc/statutes/plastic%20bags%20reduction.pdf"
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
         "t": "Ontario"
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Blue Box Regulation: bags as packaging-like products; Proposed RRCEA and Blue Box changes (proposed) · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Toronto Municipal Code Ch. 702: accept customers' reusable bags · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Toronto Municipal Code Ch. 702: paper shopping bags on request…"
        }
       ]
      ],
      [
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
         "t": "Prince Edward Island"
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
         "t": " Plastic Bag Reduction Act: plastic checkout bag ban · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Plastic Bag Reduction Act: ask first and $1 minimum for reusable bags · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Plastic Bag Reduction Act: own-bag duty and reusable bag standard"
        }
       ]
      ],
      [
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
         "href": "https://www.princeedwardisland.ca/sites/default/files/legislation/p-09-2-plastic_bag_reduction_act.pdf"
        }
       ]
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
         "t": " Montréal by-law on shopping bags · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " ÉEQ PFP (4 lines) · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Selective collection regulation: sector integration schedule"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: PFP 2027 rate 1,882.29 $/t applies"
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
         "t": "montreal.ca",
         "href": "https://montreal.ca/articles/sacs-de-plastique-ce-que-vous-devez-savoir-sur-la-reglementation-20575"
        }
       ]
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
         "t": " Regina Plastic Checkout Bag Ban Bylaw · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " SK Recycles fee (3 lines) · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Regina bylaw: no refusing customers' reusable bags or containers"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: 2027 invoice-year rate 113 cents/kg applies"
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
         "t": "regina.ca",
         "href": "https://www.regina.ca/home-property/recycling-garbage/recycling/plastic/"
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
   "k": "p",
   "runs": [
    {
     "t": "EU law caps lightweight bags at 40 per person a year and leaves the method to each country. 15 of the 27 ban thin plastic bags outright, nationally or by region; the other 12 make customers pay for them. The next EU-wide step is Jan 1, 2030, when very lightweight bags go except for hygiene and loose food."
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
         "t": "What's banned or required"
        }
       ]
      ],
      [
       [
        {
         "t": "Takeout"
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
         "t": "PPWR",
         "href": "http://publications.europa.eu/resource/celex/32025R0040"
        },
        {
         "t": " art. 34"
        }
       ]
      ],
      [
       [
        {
         "t": "Countries must hold lightweight bags (under 50 µm) to 40 a person a year, by bans, charges or both"
        }
       ]
      ],
      [
       [
        {
         "t": "Through national rules"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 31, 2025, then yearly"
        }
       ]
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
         "t": "PPWR art. 25, Annex V point 6"
        }
       ]
      ],
      [
       [
        {
         "t": "Very lightweight bags (under 15 µm), except for hygiene or loose food"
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
         "t": "EU"
        }
       ]
      ],
      [
       [
        {
         "t": "PPWR art. 25, Annex V point 3"
        }
       ]
      ],
      [
       [
        {
         "t": "Single-use plastic packaging, bags included, for food eaten on site"
        }
       ]
      ],
      [
       [
        {
         "t": "Dine-in only"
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
         "t": "Austria"
        }
       ]
      ],
      [
       [
        {
         "t": "AWG 2002 § 13j",
         "href": "https://www.ris.bka.gv.at/NormDokument.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20002086&Paragraf=13j"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic carrier bags of any thickness, except home-compostable very light bags and sewn reusables"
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
         "t": "Jan 1, 2020"
        }
       ]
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
         "t": "Wallonia AGW 2017",
         "href": "https://wallex.wallonie.be/eli/arrete/2017/07/06/2017204145/2017/08/21"
        },
        {
         "t": "; "
        },
        {
         "t": "Brussels",
         "href": "https://document.environnement.brussels/opac_css/elecfile/FOLD_20180525_Plastic_zakjes_pro_FR"
        }
       ]
      ],
      [
       [
        {
         "t": "Wallonia: single-use plastic bags; reusable means 60 µm and 20 uses. Brussels: all bags under 50 µm. Flanders only bans free bags"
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
         "t": "2016 to 2018"
        }
       ]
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
         "t": "Decree 354/2021",
         "href": "https://faolex.fao.org/docs/pdf/bul207012.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Bags under 25 µm"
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
         "t": "Nov 2, 2021"
        }
       ]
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
         "t": "ZGO NN 84/21",
         "href": "https://narodne-novine.nn.hr/clanci/sluzbeni/2021_07_84_1554.html"
        }
       ]
      ],
      [
       [
        {
         "t": "Lightweight bags under 50 µm, compostable included"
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
         "t": "Cyprus"
        }
       ]
      ],
      [
       [
        {
         "t": "KDP 68/2022",
         "href": "https://www.cylaw.org/KDP/data/2022_1_68.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Supplying bags under 50 µm, \"biodegradable\" included"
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
         "t": "Feb 18, 2023"
        }
       ]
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
         "t": "Environmental Protection Act",
         "href": "https://www.retsinformation.dk/eli/lta/2024/1093/pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic bags under 30 µm"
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
         "t": "France"
        }
       ]
      ],
      [
       [
        {
         "t": "Decree 2016-379",
         "href": "https://www.legifrance.gouv.fr/eli/decret/2016/3/30/DEVP1521486D/jo/texte"
        }
       ]
      ],
      [
       [
        {
         "t": "Single-use plastic checkout bags; other bags only if home-compostable and 60% bio-based"
        }
       ]
      ],
      [
       [
        {
         "t": "Unclear"
        }
       ]
      ],
      [
       [
        {
         "t": "Jul 1, 2016; 60% step Jan 1, 2025"
        }
       ]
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
         "t": "VerpackDG § 12",
         "href": "https://www.gesetze-im-internet.de/verpackdg/__12.html"
        }
       ]
      ],
      [
       [
        {
         "t": "Lightweight bags under 50 µm; very light bags only for hygiene or loose food"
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
         "t": "2022; narrowed Aug 12, 2026"
        }
       ]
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
         "t": "Law 4819/2021",
         "href": "https://www.fao.org/faolex/results/details/en/c/LEX-FAOC211896/"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic carrier bags need 30% recycled content"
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
         "t": "Jan 1, 2025"
        }
       ]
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
         "t": "Decree 301/2021",
         "href": "https://net.jogtar.hu/jogszabaly?docid=A2100301.KOR"
        }
       ]
      ],
      [
       [
        {
         "t": "Lightweight bags of 15 to 50 µm unless biodegradable"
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
         "t": "Italy"
        }
       ]
      ],
      [
       [
        {
         "t": "Environmental Code art. 226-bis",
         "href": "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2006-04-03;152~art226bis"
        }
       ]
      ],
      [
       [
        {
         "t": "Lightweight bags only if compostable (EN 13432); reusable plastic bags 100 to 200 µm with 10% to 30% recycled content"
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
         "t": "2017"
        }
       ]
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
         "t": "Packaging Law art. 12¹",
         "href": "https://likumi.lv/ta/id/57207-iepakojuma-likums"
        }
       ]
      ],
      [
       [
        {
         "t": "Lightweight plastic bags replaced by paper, natural fiber or bioplastic"
        }
       ]
      ],
      [
       [
        {
         "t": "Unclear"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2025"
        }
       ]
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
         "t": "S.L. 117.40",
         "href": "https://legislation.mt/eli/sl/117.40/20210120/eng/pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Supplying bags under 50 µm, unless compostable or reusable"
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
         "t": "Romania"
        }
       ]
      ],
      [
       [
        {
         "t": "Law 249/2015 art. 5 ("
        },
        {
         "t": "consolidation",
         "href": "https://www.rubinian.com/legea-249-2015-gestionarea-ambalajelor-si-a-deseurilor-de-ambalaje"
        },
        {
         "t": ")"
        }
       ]
      ],
      [
       [
        {
         "t": "Thin bags with handles under 50 µm; only reusable bags may be sold"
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
         "t": "Spain"
        }
       ]
      ],
      [
       [
        {
         "t": "RD 293/2018",
         "href": "https://www.boe.es/buscar/act.php?id=BOE-A-2018-6651"
        }
       ]
      ],
      [
       [
        {
         "t": "Lightweight bags unless compostable; bags of 50 µm or more need 50% recycled content"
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
     "t": "The other twelve member states regulate by price, not by ban: Czechia, Estonia, Finland, Ireland, Lithuania, Luxembourg, the Netherlands, Poland, Portugal, Slovakia, Slovenia and Sweden. Belgium's federal ban was annulled in Jan 2024; its replacement is still a draft."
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
         "t": "Rule applies"
        }
       ]
      ],
      [
       [
        {
         "t": "Reaches takeout"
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
         "t": " PPWR Annex V point 6: very lightweight plastic carrier bags; PPWR Annex V point 3: single-use plastic packaging for dine-in HORECA · "
        },
        {
         "t": "Reuse target:",
         "b": 1
        },
        {
         "t": " PPWR Art. 34 lightweight plastic carrier bag reduction · "
        },
        {
         "t": "Marking:",
         "b": 1
        },
        {
         "t": " Directive 2019/904 SUP: lightweight plastic carrier bags in EPR scope · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " PPWR carrier bag definitions"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 31, 2026: annual 40-per-capita cap applies for each year; replaces Directive 94/62/EC Art. 4 from…"
        }
       ]
      ],
      [
       [
        {
         "t": "publications.europa.eu",
         "href": "http://publications.europa.eu/resource/celex/32025R0040"
        },
        {
         "t": " · "
        },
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
         "t": " AWG 2002 plastic carrier bag ban · "
        },
        {
         "t": "Marking:",
         "b": 1
        },
        {
         "t": " Annual carrier bag reporting · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " AWG reusable bag exemption criteria"
        }
       ]
      ],
      [
       [
        {
         "t": "Mar 15, 2027: annual report for 2026"
        }
       ]
      ],
      [
       [
        {
         "t": "ris.bka.gv.at",
         "href": "https://www.ris.bka.gv.at/NormDokument.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20002086&Paragraf=13j"
        },
        {
         "t": " · "
        },
        {
         "t": "ris.bka.gv.at",
         "href": "https://www.ris.bka.gv.at/NormDokument.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20002086&Paragraf=13k"
        }
       ]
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
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Wallonia (2 lines); Brussels; Federal draft royal decree on single-use plastic bags (proposed) · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Flanders: no free lightweight plastic bags"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 31, 2029: last day for the wet-food compostable bag exception and the <15 µm aquatic-plant/animal…"
        }
       ]
      ],
      [
       [
        {
         "t": "fao.org",
         "href": "https://www.fao.org/faolex/results/details/en/c/LEX-FAOC222442/"
        },
        {
         "t": " · "
        },
        {
         "t": "wallex.wallonie.be",
         "href": "https://wallex.wallonie.be/eli/arrete/2017/07/06/2017204145/2017/08/21"
        }
       ]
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
         "t": " Ban on thin plastic bags under 25 µm · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Thin bags under SUP EPR · "
        },
        {
         "t": "Marking:",
         "b": 1
        },
        {
         "t": " Monthly declaration of plastic shopping bags"
        }
       ]
      ],
      [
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
         "t": " Ban on lightweight plastic carrier bags · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Waste-management fee on plastic carrier bags"
        }
       ]
      ],
      [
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
         "href": "https://narodne-novine.nn.hr/clanci/sluzbeni/2021_07_84_1554.html"
        },
        {
         "t": " · "
        },
        {
         "t": "narodne-novine.nn.hr",
         "href": "https://narodne-novine.nn.hr/clanci/sluzbeni/2024_11_137_2258.html"
        }
       ]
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
         "t": " Ban on thin plastic carrier bags"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "cylaw.org",
         "href": "https://www.cylaw.org/KDP/data/2022_1_68.pdf"
        }
       ]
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
         "t": " Packaging Act: no free plastic carrier bags · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " SUP EPR: plastic carrier bags in Annex 4 Part C"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "zakonyprolidi.cz",
         "href": "https://www.zakonyprolidi.cz/cs/2001-477"
        }
       ]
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
         "t": " Ban on thin plastic carrier bags · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " No free carrier bags + DKK 4 minimum price · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Packaging excise on bags"
        }
       ]
      ],
      [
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
         "href": "https://www.retsinformation.dk/eli/lta/2024/1093/pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "retsinformation.dk",
         "href": "https://www.retsinformation.dk/eli/lta/2026/851/pdf"
        }
       ]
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
         "t": " No free thin plastic carrier bags · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Packaging excise on bags"
        }
       ]
      ],
      [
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
         "href": "https://www.riigiteataja.ee/akt/113032019103"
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Packaging EPR on carrier bags · "
        },
        {
         "t": "Marking:",
         "b": 1
        },
        {
         "t": " Plastic carrier bag reporting"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "opendata.finlex.fi",
         "href": "https://opendata.finlex.fi/finlex/avoindata/v1/akn/fi/act/statute/2021/1029/fin@"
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
         "t": " Ban on single-use plastic checkout bags; Ban on other single-use plastic bags unless home-compostable and…; Oxo-fragmentable bag ban"
        }
       ]
      ],
      [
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
         "href": "https://www.legifrance.gouv.fr/eli/decret/2016/3/30/DEVP1521486D/jo/texte"
        },
        {
         "t": " · "
        },
        {
         "t": "ecologie.gouv.fr",
         "href": "https://www.ecologie.gouv.fr/politiques-publiques/fin-sacs-plastique"
        }
       ]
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
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " VerpackDG lightweight plastic carrier bag ban · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Single-use plastics fund levy: lightweight carrier bags; Single-use plastics fund levy: bags and film wrappers with food for…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "gesetze-im-internet.de",
         "href": "https://www.gesetze-im-internet.de/verpackdg/__12.html"
        },
        {
         "t": " · "
        },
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
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Plastic carrier bag environmental levy · "
        },
        {
         "t": "Recycled content:",
         "b": 1
        },
        {
         "t": " 30% recycled plastic in carrier bags · "
        },
        {
         "t": "Marking:",
         "b": 1
        },
        {
         "t": " Producer marking on bags"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 31, 2027: quarterly levy return due by the last day of the month after each quarter"
        }
       ]
      ],
      [
       [
        {
         "t": "fao.org",
         "href": "https://www.fao.org/faolex/results/details/en/c/LEX-FAOC211896/"
        }
       ]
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
         "t": " Ban on lightweight plastic carrier bags 15-50 µm · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Environmental product fee on plastic carrier bags"
        }
       ]
      ],
      [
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
         "href": "https://net.jogtar.hu/jogszabaly?docid=A1100085.TV"
        }
       ]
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
         "t": " Plastic bag environmental levy"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 19, 2027: Q4 2026 levy return due"
        }
       ]
      ],
      [
       [
        {
         "t": "irishstatutebook.ie",
         "href": "https://www.irishstatutebook.ie/eli/2023/si/698/made/en/html"
        }
       ]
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
         "t": " Environmental Code art. 226-bis: lightweight bag ban · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Art. 226-bis/226-ter: no free bags, price on receipt · "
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
         "t": " SUP decree: lightweight bags under EPR · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Art. 226-bis: reusable plastic bag specification; Art. 226-ter: ultralight bags compostable and 60% renewable"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: start date in force today; the 2027 budget bill would move it to Jul 1, 2027, not yet…"
        }
       ]
      ],
      [
       [
        {
         "t": "normattiva.it",
         "href": "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2006-04-03;152~art226bis"
        },
        {
         "t": " · "
        },
        {
         "t": "normattiva.it",
         "href": "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2006-04-03;152~art226ter"
        }
       ]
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
         "t": " Packaging Law art. 12.1: lightweight plastic bag replacement · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Packaging Law art. 12.1: no free plastic bags · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Natural Resources Tax on plastic carrier bags · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Packaging Law art. 12.1: consumer information on reusable bags"
        }
       ]
      ],
      [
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
         "href": "https://likumi.lv/ta/id/57207-iepakojuma-likums"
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
         "t": "Yes"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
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
         "t": " Packaging Law: no free lightweight plastic bags; Packaging Law: no free very lightweight bags · Not yet confirmed from an official source"
        }
       ]
      ],
      [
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
         "href": "https://leap.unep.org/en/countries/lt/national-legislation/law-no-xiii-1017-amending-law-no-ix-517-management-packaging-and"
        },
        {
         "t": " · "
        },
        {
         "t": "lrt.lt",
         "href": "https://www.lrt.lt/en/news-in-english/19/1822632/lithuania-bans-free-plastic-bags-waits-for-eu-regulation-on-microplastics"
        }
       ]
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
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " No free bags of any material; No free plastic bags · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Bill 8482: PPWR alignment of the packaging law (proposed)"
        }
       ]
      ],
      [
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
         "href": "https://wdocs-pub.chd.lu/docs/exped/0130/026/260269.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "legilux.public.lu",
         "href": "https://legilux.public.lu/eli/etat/leg/loi/2017/03/21/a330/jo/fr"
        }
       ]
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
         "t": " Restrictions on Placing on the Market of Plastic Carrier Bags… · "
        },
        {
         "t": "Marking:",
         "b": 1
        },
        {
         "t": " Compostable bag certification and labelling"
        }
       ]
      ],
      [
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
         "href": "https://legislation.mt/eli/sl/117.40/20210120/eng/pdf"
        }
       ]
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
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " No free plastic carrier bags · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " SUP litter-cost contribution for lightweight carrier bags"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "repository.officiele-overheidspublicaties.nl",
         "href": "https://repository.officiele-overheidspublicaties.nl/bwb/BWBR0037392/2024-01-01_0/xml/BWBR0037392_2024-01-01_0.xml"
        },
        {
         "t": " · "
        },
        {
         "t": "wetten.overheid.nl",
         "href": "https://wetten.overheid.nl/BWBR0052653"
        }
       ]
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
         "t": " Recycling fee on plastic carrier bags · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " SUP waste-cost fee on lightweight bags"
        }
       ]
      ],
      [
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
         "href": "https://api.sejm.gov.pl/eli/acts/DU/2025/870/text.pdf"
        },
        {
         "t": " · "
        },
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
         "t": " Lei 77/2019: very light bags for bread, fruit and vegetables · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " UNILEX art. 25: no free checkout bags of any material · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Contribution on light plastic bags; Contribution on very light plastic bags · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " SUP decree: lightweight bags awareness duty · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Lei 77/2019 art. 5: reusable alternatives at bulk counters"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "apambiente.pt",
         "href": "https://apambiente.pt/sites/default/files/_Residuos/FluxosEspecificosResiduos/ERE/Sacos-Plastico-Leves/faq_sacos.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "info.portaldasfinancas.gov.pt",
         "href": "https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/legislacao/diplomas_legislativos/Documents/Lei_82D_2014.pdf"
        }
       ]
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
         "t": " Law 249/2015 art. 5-: thin bags with handles · "
        },
        {
         "t": "Marking:",
         "b": 1
        },
        {
         "t": " Law 249/2015 art. 9: compostable bag labelling · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Law 249/2015 art. 13: only reusable bags may be sold"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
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
         "t": " Plastic bags only for payment at cost or more · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " SUP EPR for lightweight plastic bags · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Duty to offer other bag types"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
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
         "t": "—"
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
         "t": " No free plastic carrier bags · "
        },
        {
         "t": "Take-back:",
         "b": 1
        },
        {
         "t": " Optional free swap of worn bags · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Lightweight bag ceiling of 40 per person"
        }
       ]
      ],
      [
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
         "href": "https://leap.unep.org/sites/default/files/legislation/SVN/2018-01-4120-2006-01-3703-npb10.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "uradni-list.si",
         "href": "https://www.uradni-list.si/glasilo-uradni-list-rs/vsebina/2021-01-1053"
        }
       ]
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
         "t": " RD 293/2018: lightweight bag ban unless compostable · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " RD 293/2018: mandatory per-bag charge · "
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
         "t": " SUP EPR: lightweight bags in Annex IV of Ley 7/2022; Ecoembes 2027 household packaging fees · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Duty to accept the customer's own bags and containers · "
        },
        {
         "t": "Recycled content:",
         "b": 1
        },
        {
         "t": " RD 293/2018: 50% recycled content in thick bags · "
        },
        {
         "t": "Marking:",
         "b": 1
        },
        {
         "t": " RD 293/2018: compostable bag labelling and producer register"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: 2027 fee schedule applies"
        }
       ]
      ],
      [
       [
        {
         "t": "boe.es",
         "href": "https://www.boe.es/buscar/act.php?id=BOE-A-2018-6651"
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Littering fee on thin plastic carrier bags · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Duty to inform consumers about plastic bags; Thin-bag consumption ceiling of 40 per person"
        }
       ]
      ],
      [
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
         "href": "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/forordning-20211002-om-nedskrapningsavgifter_sfs-2021-1002/"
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
   "k": "p",
   "runs": [
    {
     "t": "The UK charges rather than bans: Wales enacted a ban in 2023 but hasn't brought it into force. Outside the EU, the Balkans and the Caucasus have moved furthest. Albania, Georgia, Iceland and North Macedonia ban plastic carrier bags; Montenegro, Ukraine and Moldova ban thin ones."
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
         "t": "What's banned or required"
        }
       ]
      ],
      [
       [
        {
         "t": "Takeout"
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
         "t": "UK nations"
        }
       ]
      ],
      [
       [
        {
         "t": "England",
         "href": "https://www.legislation.gov.uk/uksi/2015/776/schedule/2"
        },
        {
         "t": ", "
        },
        {
         "t": "Scotland",
         "href": "https://www.legislation.gov.uk/ssi/2014/161/data.xml"
        },
        {
         "t": ", "
        },
        {
         "t": "Wales",
         "href": "https://www.legislation.gov.uk/wsi/2010/2880/regulation/6"
        },
        {
         "t": ", "
        },
        {
         "t": "Northern Ireland",
         "href": "https://www.legislation.gov.uk/nisr/2022/33/made"
        }
       ]
      ],
      [
       [
        {
         "t": "Charges only (next section). Wales lists plastic bags of 49 µm or less as banned, but that entry isn't in force"
        }
       ]
      ],
      [
       [
        {
         "t": "Partly: bags holding only unwrapped food are exempt; NI exempts hot-food bags"
        }
       ]
      ],
      [
       [
        {
         "t": "Charges 2011 to 2022"
        }
       ]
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
         "t": "No free bags at a fixed state price; producers of bags under 50 µm must run awareness campaigns; oxo bags banned"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes, restaurants and cafes named"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 5, 2026; oxo Jul 1, 2028"
        }
       ]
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
         "t": "Waste law amendment",
         "href": "https://faolex.fao.org/docs/pdf/alb210156.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic carrier bags under 70 µm per side, and oxo bags"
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
         "t": "Georgia"
        }
       ]
      ],
      [
       [
        {
         "t": "Technical Regulation on bags",
         "href": "https://matsne.gov.ge/ka/document/view/4622676"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic carrier bags except certified compostable or 50 µm and larger"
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
         "t": "Apr 1, 2019"
        }
       ]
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
         "t": "Government notice",
         "href": "https://www.stjornarradid.is/efst-a-baugi/frettir/stok-frett/2019-05-07-Althingi-samthykkir-log-sem-banna-plastburdarpoka-"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic carrier bags of any thickness; no free bags of any material since 2019"
        }
       ]
      ],
      [
       [
        {
         "t": "Unclear"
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
         "t": "North Macedonia"
        }
       ]
      ],
      [
       [
        {
         "t": "Packaging Law",
         "href": "https://faolex.fao.org/docs/pdf/mac209456.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic carrier bags; only certified biodegradable bags, sold for MKD 15"
        }
       ]
      ],
      [
       [
        {
         "t": "Unclear"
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
         "t": "Montenegro"
        }
       ]
      ],
      [
       [
        {
         "t": "Waste Management Law",
         "href": "https://faolex.fao.org/docs/pdf/mne230606.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Bags of 15 to 50 µm"
        }
       ]
      ],
      [
       [
        {
         "t": "Unclear"
        }
       ]
      ],
      [
       [
        {
         "t": "Apr 20, 2024"
        }
       ]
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
         "t": "Law 1489-IX"
        }
       ]
      ],
      [
       [
        {
         "t": "Bags under 50 µm and oxo bags; thicker bags may not be free"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes, catering named"
        }
       ]
      ],
      [
       [
        {
         "t": "2021 to 2023"
        }
       ]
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
         "t": "Law on internal trade"
        }
       ]
      ],
      [
       [
        {
         "t": "Bags under 50 µm; no free bags since 2017"
        }
       ]
      ],
      [
       [
        {
         "t": "Unclear"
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
         "t": "Switzerland: Geneva"
        }
       ]
      ],
      [
       [
        {
         "t": "Cantonal law",
         "href": "https://silgeneve.ch/legis/data/rsg_l1_20.htm"
        }
       ]
      ],
      [
       [
        {
         "t": "No free plastic bags at checkout"
        }
       ]
      ],
      [
       [
        {
         "t": "Unclear"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2020"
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
     "t": "Norway, Russia, Belarus, Serbia and Bosnia cover bags through producer fees or reporting rather than bans or customer charges."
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
         "t": "Rule applies"
        }
       ]
      ],
      [
       [
        {
         "t": "Reaches takeout"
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
         "t": " Waste law amendment: plastic carrier bag ban"
        }
       ]
      ],
      [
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
         "href": "https://faolex.fao.org/docs/pdf/alb210156.pdf"
        }
       ]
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
         "t": " EPR payment for plastic bags; EPR payment for compostable plastic bags; EPR payment for paper sacks and bags"
        }
       ]
      ],
      [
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
         "t": " FBiH decree on fees for plastic carrier bags · Not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "paragraf.ba",
         "href": "https://www.paragraf.ba/dnevne-vijesti/19022020/19022020-vijest4.html"
        }
       ]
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
         "t": " Single use carrier bag charge · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Plastic Packaging Tax · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Returnable multiple-reuse bag exemption · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " pEPR carrier-bag data reporting"
        }
       ]
      ],
      [
       [
        {
         "t": "Apr 1, 2027: 2026 data due"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.gov.uk",
         "href": "https://www.legislation.gov.uk/uksi/2015/776/article/3"
        },
        {
         "t": " · "
        },
        {
         "t": "legislation.gov.uk",
         "href": "https://www.legislation.gov.uk/uksi/2015/776/schedule/2"
        }
       ]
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
         "t": " Technical Regulation on plastic and biodegradable bags · "
        },
        {
         "t": "Marking:",
         "b": 1
        },
        {
         "t": " Bag labeling"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "matsne.gov.ge",
         "href": "https://matsne.gov.ge/ka/document/view/4325640"
        },
        {
         "t": " · "
        },
        {
         "t": "matsne.gov.ge",
         "href": "https://matsne.gov.ge/ka/document/view/4622676"
        }
       ]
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
         "t": " Plastic carrier bag ban at points of sale · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " No free carrier bags of any material · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Recycling fee on thin plastic carrier bags · "
        },
        {
         "t": "Reuse target:",
         "b": 1
        },
        {
         "t": " Carrier bag consumption targets"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "stjornarradid.is",
         "href": "https://www.stjornarradid.is/efst-a-baugi/frettir/stok-frett/2019-05-07-Althingi-samthykkir-log-sem-banna-plastburdarpoka-"
        },
        {
         "t": " · "
        },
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
         "t": "Yes"
        }
       ]
      ],
      [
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
         "t": " Law on internal trade: ban on thin plastic bags · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Waste Law: ban on free plastic carrier bags"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "ampeid.org",
         "href": "https://ampeid.org/static/19b395a3aea9cde0d87500e6d92179b5/mol179370..pdf"
        }
       ]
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
         "t": " Waste Management Law: lightweight bag ban · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Seller's fee on bags over 50 µm · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " SUP EPR incl. bags"
        }
       ]
      ],
      [
       [
        {
         "t": "Apr 20, 2027: EPR system duty applies"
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
         "href": "https://www.sluzbenilist.me/propisi/389888/download"
        }
       ]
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
         "t": " Packaging Law: plastic carrier bag ban · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Mandatory 15 denar fee on biodegradable bags"
        }
       ]
      ],
      [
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
         "t": " Carrier bag levy · "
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
         "t": "Apr 1, 2027: annual rate change"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.gov.uk",
         "href": "https://www.legislation.gov.uk/nisr/2022/33/made"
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Grønt Punkt household plastic packaging fee · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Packaging EPR: plastic carrier bag reporting"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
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
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Eco-fee on polyethylene packaging articles"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: 2027 base rate 4,965 RUB/t applies"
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
         "t": " Single Use Carrier Bags Charge · "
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
         "t": "Apr 1, 2027: annual rate change"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.gov.uk",
         "href": "https://www.legislation.gov.uk/ssi/2014/161/regulation/6"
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
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Environmental fee on plastic bags"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: annex amounts are CPI-indexed each 1 January; annual report due 31 March"
        }
       ]
      ],
      [
       [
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
         "t": "—"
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
         "t": " Geneva: no free plastic bags at checkout"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "silgeneve.ch",
         "href": "https://silgeneve.ch/legis/data/rsg_l1_20.htm"
        }
       ]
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
         "t": " Single-Use Plastics Regulation: oxo-degradable ban · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Plastic bag pricing · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " GEKAP recovery participation share on plastic bags; GEKAP on paper/board packaging · "
        },
        {
         "t": "Reuse target:",
         "b": 1
        },
        {
         "t": " 40 bags per person per year target · "
        },
        {
         "t": "Marking:",
         "b": 1
        },
        {
         "t": " Single-Use Plastics Regulation: lightweight bag awareness duty"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: Ministry sets the 2027 price"
        }
       ]
      ],
      [
       [
        {
         "t": "webdosya.csb.gov.tr",
         "href": "https://webdosya.csb.gov.tr/v2/cygm/2025/12/TBL-33123gekap-20261-2-20251230105416.pdf"
        },
        {
         "t": " · "
        },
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
         "t": " Law 1489-IX on restricting plastic bags: thin and oxo bag ban · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Law 1489-IX: no free bags, Cabinet minimum price"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "kmu.gov.ua",
         "href": "https://www.kmu.gov.ua/news/iz-10-grudnya-diyatime-pershij-etap-obmezhen-na-obig-plastikovih-paketiv-yaki-zmini-ochikuvati-ukrayincyam"
        }
       ]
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
         "t": " Plastic Packaging Tax · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " pEPR disposal fees 2026/27 · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " pEPR carrier-bag data reporting"
        }
       ]
      ],
      [
       [
        {
         "t": "Apr 1, 2027: annual rate change"
        }
       ]
      ],
      [
       [
        {
         "t": "gov.uk",
         "href": "https://www.gov.uk/guidance/check-if-you-need-to-register-for-plastic-packaging-tax"
        },
        {
         "t": " · "
        },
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
         "t": " Single-use plastic carrier bag ban (proposed) · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Single Use Carrier Bags Charge · "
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
         "t": "Apr 1, 2027: annual rate change"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.gov.uk",
         "href": "https://www.legislation.gov.uk/wsi/2010/2880/regulation/6"
        },
        {
         "t": " · "
        },
        {
         "t": "legislation.gov.uk",
         "href": "https://www.legislation.gov.uk/wsi/2023/1149/article/2/made"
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
   "k": "p",
   "runs": [
    {
     "t": "The Gulf moved fastest in the last two years. The UAE has banned single-use bags of any material, paper included, since Jan 1, 2026. Oman reaches restaurants on Jul 1, 2027."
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
         "t": "What's banned or required"
        }
       ]
      ],
      [
       [
        {
         "t": "Takeout"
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
         "t": "Ministerial Resolution 380/2022",
         "href": "https://faolex.fao.org/docs/pdf/uae221657.pdf"
        },
        {
         "t": " art. 4"
        }
       ]
      ],
      [
       [
        {
         "t": "Single-use plastic bags, biodegradable included (2024); single-use bags of any material, paper included (2026). Shops must keep reusable bags on sale"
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
         "t": "Jan 1, 2024; Jan 1, 2026"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "UAE: Dubai"
        }
       ]
      ],
      [
       [
        {
         "t": "Executive Council Resolution 124/2023",
         "href": "https://mediaoffice.ae/en/news/2023/december/31-12/hamdan-bin-mohammed-issues-resolution"
        }
       ]
      ],
      [
       [
        {
         "t": "Single-use bags of any material, paper included; ended the 25-fils charge. Fines AED 200 to 2,000"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes, restaurants and delivery named"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic Jan 1, 2024; all Jun 1, 2024"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "UAE: Abu Dhabi"
        }
       ]
      ],
      [
       [
        {
         "t": "Environment Agency ban",
         "href": "https://www.mediaoffice.abudhabi/en/environment/the-environment-agency-abu-dhabi-announces-ban-on-single-use-plastic-bags-from-june-2022/"
        }
       ]
      ],
      [
       [
        {
         "t": "Single-use plastic bags"
        }
       ]
      ],
      [
       [
        {
         "t": "Unclear"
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
         "t": "Oman"
        }
       ]
      ],
      [
       [
        {
         "t": "Environment Authority Decision 8/2024",
         "href": "https://qanoon.om/p/2024/ea20240008/"
        }
       ]
      ],
      [
       [
        {
         "t": "Bags under 50 µm now; all plastic bags phased out by sector, restaurants and cafes last. Fines OMR 50 to 1,000"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes, from Jul 1, 2027"
        }
       ]
      ],
      [
       [
        {
         "t": "Feb 12, 2024; restaurants Jul 1, 2027"
        }
       ]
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
         "t": "Resolution 7/2026",
         "href": "https://www.gdnonline.com/Details/1399084/Bahrain-to-ban-single-use-plastic-bags-with-thickness-of-less-than-57-microns-from-August-20"
        }
       ]
      ],
      [
       [
        {
         "t": "Single-use plastic bags under 57 µm, produce bags included"
        }
       ]
      ],
      [
       [
        {
         "t": "Unclear"
        }
       ]
      ],
      [
       [
        {
         "t": "Aug 20, 2026"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Qatar"
        }
       ]
      ],
      [
       [
        {
         "t": "Ministerial Decision 143/2022",
         "href": "https://www.qna.org.qa/en/News-Area/News/2022-06/23/0037-ministry-of-municipality-announces-controls-for-single-use-plastic-bags"
        }
       ]
      ],
      [
       [
        {
         "t": "Single-use plastic bags under 40 µm in all shops; permitted bags carry a reuse, recycle or biodegradable symbol"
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
         "t": "Nov 15, 2022"
        }
       ]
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
         "t": "Disposable Carrier Bags Law 2016",
         "href": "https://www.gov.il/BlobFolder/guide/plastic_bags_use/ar/waste_plastic_bag_law_2016.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Bags under 20 µm; large food chains must charge for 20 to 50 µm bags"
        }
       ]
      ],
      [
       [
        {
         "t": "No: restaurant bags fall outside the definition"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2017"
        }
       ]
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
         "t": "SASO degradable plastics regulation",
         "href": "https://saso.gov.sa/ar/mediacenter/news/Pages/saso_news_1064.aspx"
        }
       ]
      ],
      [
       [
        {
         "t": "Single-use plastic bags must contain an oxo-biodegradable additive and carry the SASO logo"
        }
       ]
      ],
      [
       [
        {
         "t": "Unclear"
        }
       ]
      ],
      [
       [
        {
         "t": "Apr 14, 2017"
        }
       ]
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
         "t": "Regulation 45/2017",
         "href": "https://leap.unep.org/en/countries/jo/national-legislation/regulations-biodegradable-plastic-shopping-bags-and-its"
        }
       ]
      ],
      [
       [
        {
         "t": "Non-biodegradable and black plastic bags; multi-use bags of 50 µm or more exempt"
        }
       ]
      ],
      [
       [
        {
         "t": "Unclear"
        }
       ]
      ],
      [
       [
        {
         "t": "2017"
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
     "t": "Kuwait has no bag rule; Lebanon couldn't be confirmed. Saudi Arabia is the one market that requires oxo-degradable bags, which most others ban."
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
         "t": "Rule applies"
        }
       ]
      ],
      [
       [
        {
         "t": "Reaches takeout"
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
         "t": "Yes"
        }
       ]
      ],
      [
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
         "t": " MOIC Resolution 7/2026 banning single-use plastic bags under 57 µm"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "gdnonline.com",
         "href": "https://www.gdnonline.com/Details/1399084/Bahrain-to-ban-single-use-plastic-bags-with-thickness-of-less-than-57-microns-from-August-20"
        }
       ]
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
         "t": " Law to Reduce the Use of Disposable Carrier Bags 5776-2016, s.3… · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Carrier Bags Law s.4-6: mandatory charge and levy at large retailers · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Packaging Law 5771-2011 · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Carrier Bags Law levy earmarked for reusable alternatives"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "gov.il",
         "href": "https://www.gov.il/BlobFolder/guide/plastic_bags_use/ar/waste_plastic_bag_law_2016.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "chamber.org.il",
         "href": "https://www.chamber.org.il/media/146151/תמיר-דף-מידע.pdf"
        }
       ]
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
         "t": " Regulation No. 45 of 2017 on biodegradable plastic shopping bags · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Instructions implementing the national EPR mechanism for packaging… · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Durable multi-use bag carve-out · Not yet confirmed from an official source"
        }
       ]
      ],
      [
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
         "t": "Oman"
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
         "t": " Environment Authority Decision 8/2024 - thin bag ban; Environment Authority Decision 8/2024 - phased ban on all plastic…"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: phase 6 sectors; restaurants and individuals follow on Jul 1, 2027"
        }
       ]
      ],
      [
       [
        {
         "t": "qanoon.om",
         "href": "https://qanoon.om/p/2024/ea20240008/"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Qatar"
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
         "t": " Minister of Municipality Decision 143/2022 on controls for plastic… · "
        },
        {
         "t": "Marking:",
         "b": 1
        },
        {
         "t": " Decision 143/2022 bag marking · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Decision 143/2022 multi-use alternative"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "qna.org.qa",
         "href": "https://www.qna.org.qa/en/News-Area/News/2022-06/23/0037-ministry-of-municipality-announces-controls-for-single-use-plastic-bags"
        }
       ]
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
         "t": "—"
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
         "t": " SASO degradable-plastic logo · "
        },
        {
         "t": "Also:",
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
        },
        {
         "t": " · "
        },
        {
         "t": "saso.gov.sa",
         "href": "https://saso.gov.sa/ar/eservices/Documents/Conformity-Certification-Program-Biodegradable-Plastic-Products.pdf"
        }
       ]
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
         "t": " Ministerial Resolution 380/2022 on single-use products - shopping bags; Dubai Executive Council Resolution 124/2023 regulating single-use…; Abu Dhabi single-use plastic bag ban · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " MR 380/2022 art. 6 multi-use alternatives; Dubai ECR 124/2023 reusable alternatives duty"
        }
       ]
      ],
      [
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
         "t": "mediaoffice.ae",
         "href": "https://mediaoffice.ae/en/news/2023/december/31-12/hamdan-bin-mohammed-issues-resolution"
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
     "t": "No rule on carryout bags found: Kuwait."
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
     "t": "All 23 African markets checked have a bag rule, and 9 of them ban plastic carrier bags at any thickness. Every rule found reaches takeout, except where the law is silent. Ethiopia's grace period ended on Jan 31, 2026, and South Africa requires 100% recycled content from Jan 1, 2027."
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
         "t": "What's banned or required"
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
         "t": "Botswana"
        }
       ]
      ],
      [
       [
        {
         "t": "Waste Management Regulations 2018",
         "href": "https://leap.unep.org/sites/default/files/legislation/Waste%20Management%20Regulations%202018.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic carrier and flat bags, except bread, bin and thin barrier bags"
        }
       ]
      ],
      [
       [
        {
         "t": "Nov 1, 2018"
        }
       ]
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
         "t": "Joint order on non-biodegradable packaging",
         "href": "https://faolex.fao.org/docs/pdf/cmr205197.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Non-biodegradable bags of 60 µm or less; thicker bags need a permit and labels"
        }
       ]
      ],
      [
       [
        {
         "t": "Apr 24, 2014"
        }
       ]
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
         "t": "Decree and order of 2014",
         "href": "https://faolex.fao.org/docs/pdf/ivc132141.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Ordinary plastic bags under 30 µm or unlabelled; biodegradable only with approval"
        }
       ]
      ],
      [
       [
        {
         "t": "2014"
        }
       ]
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
         "t": "Proclamation 1383/2025",
         "href": "https://faolex.fao.org/docs/pdf/eth240593.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Single-use plastics, bags included, with no exemption for bags"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 31, 2026"
        }
       ]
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
         "t": "Gazette Notice 2356/2017",
         "href": "https://faolex.fao.org/docs/pdf/ken165294.pdf"
        },
        {
         "t": "; LN 181/2024"
        }
       ]
      ],
      [
       [
        {
         "t": "All plastic carrier and flat bags; since Nov 4, 2024 any plastic bag, non-woven PP included, needs NEMA approval and 30% recycled content"
        }
       ]
      ],
      [
       [
        {
         "t": "Aug 28, 2017"
        }
       ]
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
         "t": "Plastics Regulations 2015",
         "href": "https://faolex.fao.org/docs/pdf/mlw247545.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic carrier and flat bags thinner than 60 µm"
        }
       ]
      ],
      [
       [
        {
         "t": "Mar 20, 2015"
        }
       ]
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
         "t": "Banning of Plastic Bags Regulations",
         "href": "<https://environment.govmu.org/Documents/Legislations/2025/Environment%20Protection%20(Banning%20of%20Plastic%20Bags"
        },
        {
         "t": "%20(Amendment)%20Regulations%202025.pdf>)"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic bags of any type for carrying goods, non-woven PP included; compostable bags only if listed"
        }
       ]
      ],
      [
       [
        {
         "t": "Mar 1, 2021; tightened Oct 1, 2025"
        }
       ]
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
         "t": "Law 77-15",
         "href": "https://faolex.fao.org/docs/pdf/mor178274.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic bags at any thickness, given free or sold"
        }
       ]
      ],
      [
       [
        {
         "t": "Jul 1, 2016"
        }
       ]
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
         "t": "Decree 16/2015",
         "href": "https://faolex.fao.org/docs/pdf/moz148141.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Bags under 30 µm; bags may not be free and must be priced separately"
        }
       ]
      ],
      [
       [
        {
         "t": "2015 to 2016"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Nigeria: Lagos"
        }
       ]
      ],
      [
       [
        {
         "t": "State single-use plastics ban",
         "href": "https://www.channelstv.com/2025/07/01/lagos-enforces-single-use-plastic-ban/"
        }
       ]
      ],
      [
       [
        {
         "t": "Carrier bags under 40 µm"
        }
       ]
      ],
      [
       [
        {
         "t": "Jul 1, 2025"
        }
       ]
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
         "t": "Law 17/2019",
         "href": "https://faolex.fao.org/docs/pdf/rwa201553.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic carry bags of any kind; home-compostable or woven PP only with a permit"
        }
       ]
      ],
      [
       [
        {
         "t": "Sep 23, 2019"
        }
       ]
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
         "t": "Law 2020-04",
         "href": "https://faolex.fao.org/docs/pdf/sen200382.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Checkout plastic bags at any thickness, biodegradable included"
        }
       ]
      ],
      [
       [
        {
         "t": "Apr 20, 2020"
        }
       ]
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
         "t": "Restriction regulations 2017",
         "href": "https://faolex.fao.org/docs/pdf/sey177684.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Every plastic bag except listed exempt uses"
        }
       ]
      ],
      [
       [
        {
         "t": "Jul 1, 2017"
        }
       ]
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
         "t": "GN 317/2021",
         "href": "https://www.gov.za/sites/default/files/gcis_document/202104/44421gon317.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Bags below the VC 8087 spec (24 µm); 100% recycled content"
        }
       ]
      ],
      [
       [
        {
         "t": "Spec 2003; 100% from Jan 1, 2027"
        }
       ]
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
         "t": "GN 291/2022",
         "href": "https://faolex.fao.org/docs/pdf/tan215725.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "All plastic carrier bags, any thickness"
        }
       ]
      ],
      [
       [
        {
         "t": "2019; current rules May 6, 2022"
        }
       ]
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
         "t": "Decree 2020-32",
         "href": "https://faolex.fao.org/docs/pdf/tun195579.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Bags under 40 µm or 30 L, oxo bags; every permitted bag needs an Arabic marking"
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
         "t": "Uganda"
        }
       ]
      ],
      [
       [
        {
         "t": "National Environment Act s 76",
         "href": "https://faolex.fao.org/docs/pdf/uga192395.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "PE and PP carrier bags of 30 µm or less; makers must run a buy-back"
        }
       ]
      ],
      [
       [
        {
         "t": "2019"
        }
       ]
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
         "t": "SI 65/2018",
         "href": "https://faolex.fao.org/docs/pdf/zam228997.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Carrier and flat bags below the Zambian standard; makers and retailers must register"
        }
       ]
      ],
      [
       [
        {
         "t": "Feb 13, 2019"
        }
       ]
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
         "t": "SI 98/2010",
         "href": "https://faolex.fao.org/docs/pdf/zim171720.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic packaging under 30 µm unless biodegradable"
        }
       ]
      ],
      [
       [
        {
         "t": "2010"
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
     "t": "Algeria, Egypt, Ghana and Namibia tax or charge for bags rather than banning them; see the next section."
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
         "t": "Rule applies"
        }
       ]
      ],
      [
       [
        {
         "t": "Reaches takeout"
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
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Taxe sur les sacs en plastique importés et/ou produits localement · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Packaging in contact with food"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "joradp.dz",
         "href": "https://www.joradp.dz/FTP/jo-francais/2024/F2024084.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/alg45917.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Botswana"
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
         "t": " Waste Management Regulations, 2018 · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Control of Goods, Prices and Other Charges Regulations, 2021"
        }
       ]
      ],
      [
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
         "href": "https://leap.unep.org/sites/default/files/legislation/Waste%20Management%20Regulations%202018.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "leap.unep.org",
         "href": "https://leap.unep.org/sites/default/files/legislation/BWA/control-of-goods-prices-and-other-charges-plastic-carrier-bags-and-flat-bags-levy-regulations-2021-s-i-no-51-of-2021.pdf"
        }
       ]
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
         "t": " Arrêté conjoint réglementant les emballages non biodégradables · "
        },
        {
         "t": "Marking:",
         "b": 1
        },
        {
         "t": " Arrêté 004/2012 labelling, permit and deposit duties"
        }
       ]
      ],
      [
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
         "t": "Côte d'Ivoire"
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
         "t": " Décret portant interdiction de la production, de l'importation, de…; Arrêté défininissant le sachet plastique ordinaire interdit"
        }
       ]
      ],
      [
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
         "href": "https://faolex.fao.org/docs/pdf/ivc132141.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/ivc140609.pdf"
        }
       ]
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
         "t": " EPR for plastic shopping bags"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "dlapiper.com",
         "href": "https://www.dlapiper.com/en-hu/insights/publications/2026/02/extended-producer-responsibility-in-egypt"
        }
       ]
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
         "t": " Solid Waste Management and Disposal Proclamation - single-use… · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Producer responsibility for plastic products"
        }
       ]
      ],
      [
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
         "t": " Environmental excise duty on plastic and plastic products"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "globalfoodlaws.georgetown.edu",
         "href": "https://globalfoodlaws.georgetown.edu/wp-content/uploads/2026/03/Ghana_2014_Excise-Duty-Act-878_EN.pdf"
        }
       ]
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
         "t": " Ban on plastic carrier and flat bags; Management and Control of Plastic Packaging Materials Regulations… · "
        },
        {
         "t": "Marking:",
         "b": 1
        },
        {
         "t": " LN 181/2024 labelling and recycled content"
        }
       ]
      ],
      [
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
         "href": "https://faolex.fao.org/docs/pdf/ken165294.pdf"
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
         "t": " Environment Management Regulations, 2015"
        }
       ]
      ],
      [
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
         "t": " Environment Protection Regulations 2020 · "
        },
        {
         "t": "Marking:",
         "b": 1
        },
        {
         "t": " Registration, clearance and labelling of compostable and exempt bags · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Environment Protection Regulations 2025"
        }
       ]
      ],
      [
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
         "href": "https://environment.govmu.org/Documents/Legislations/B.%20Regulations/21.%20GN%20197%20of%202020%20-%20Environment%20Protection%20%28Banning%20of%20Plastic%20Bags%29%20Regulations%202020.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "environment.govmu.org",
         "href": "https://environment.govmu.org/Documents/Legislations/2025/Environment%20Protection%20%28Banning%20of%20Plastic%20Bags%29%20%28Amendment%29%20Regulations%202025.pdf"
        }
       ]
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
         "t": " Loi n° 77-15 portant interdiction de la fabrication, de…"
        }
       ]
      ],
      [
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
         "href": "https://faolex.fao.org/docs/pdf/mor178274.pdf"
        }
       ]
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
         "t": " Regulamento sobre a Gestão e Controlo do Saco de Plástico · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Ban on free plastic bags and separate bag price · "
        },
        {
         "t": "Marking:",
         "b": 1
        },
        {
         "t": " Bag labelling and NM 596 conformity"
        }
       ]
      ],
      [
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
         "href": "https://faolex.fao.org/docs/pdf/moz148141.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Namibia"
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
         "t": " Environmental levy on plastic carrier bags"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "lac.org.na",
         "href": "https://www.lac.org.na/laws/2019/6967.pdf"
        }
       ]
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
         "t": " Lagos State ban on single-use plastics · "
        },
        {
         "t": "Take-back:",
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
         "t": " Law relating to the prohibition of manufacturing, importation, use… · "
        },
        {
         "t": "Take-back:",
         "b": 1
        },
        {
         "t": " Collection duty"
        }
       ]
      ],
      [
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
         "t": " Loi relative à la prévention et à la réduction de l'incidence sur… · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Taxe plastique (proposed)"
        }
       ]
      ],
      [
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
         "t": " Environment Protection Regulations 2017 · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Customs Management Regulations 2026 - bag import permits"
        }
       ]
      ],
      [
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
         "href": "https://faolex.fao.org/docs/pdf/sey177684.pdf"
        },
        {
         "t": " · "
        },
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
         "t": " Plastic Carrier Bags and Plastic Flat Bags Regulations · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Environmental levy on plastic bags · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " EPR scheme for paper, packaging and some single-use products · "
        },
        {
         "t": "Recycled content:",
         "b": 1
        },
        {
         "t": " Post-consumer recyclate minimums for carrier and flat bags"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: 100% post-consumer recyclate requirement starts"
        }
       ]
      ],
      [
       [
        {
         "t": "gov.za",
         "href": "https://www.gov.za/sites/default/files/gcis_document/202104/44421gon317.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "sars.gov.za",
         "href": "https://www.sars.gov.za/legal-lprim-ce-sch1p3a-schedule-no-1-part-3a/"
        }
       ]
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
         "t": " Environmental Management Regulations, 2022"
        }
       ]
      ],
      [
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
         "href": "https://faolex.fao.org/docs/pdf/tan215725.pdf"
        }
       ]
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
         "t": " Décret gouvernemental fixant les types de sacs en plastique… · "
        },
        {
         "t": "Marking:",
         "b": 1
        },
        {
         "t": " Mandatory bag marking"
        }
       ]
      ],
      [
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
         "href": "https://faolex.fao.org/docs/pdf/tun195579.pdf"
        }
       ]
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
         "t": " National Environment Act 2019 s.76 · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Duty to minimise single-use plastics) · "
        },
        {
         "t": "Take-back:",
         "b": 1
        },
        {
         "t": " Producer duties for plastics; Waste Management Regulations 2020 reg…"
        }
       ]
      ],
      [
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
         "t": " Environmental Management Regulations, 2018 - bag standard · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " ZEMA EPR registration for plastic carrier and flat bags"
        }
       ]
      ],
      [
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
         "t": " Environmental Management Regulations, 2010 · "
        },
        {
         "t": "Marking:",
         "b": 1
        },
        {
         "t": " S.I. 98/2010 consignment slips and markings"
        }
       ]
      ],
      [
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
   "k": "h",
   "level": 3,
   "text": "Asia"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Asia splits in two. South Asia bans by thickness or outright: India's floor is 120 µm, and Maharashtra and Tamil Nadu ban plastic bags at any thickness. East Asia's richer markets make bags cost money instead. China is the one large market whose ban names restaurant takeout outright."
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
         "t": "What's banned or required"
        }
       ]
      ],
      [
       [
        {
         "t": "Takeout"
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
         "t": "China"
        }
       ]
      ],
      [
       [
        {
         "t": "NDRC and MEE 2020 No. 80",
         "href": "https://www.gov.cn/zhengce/zhengceku/2020-01/20/content_5470895.htm"
        }
       ]
      ],
      [
       [
        {
         "t": "Bags under 25 µm nationwide; non-degradable bags in malls, supermarkets, pharmacies and restaurant takeout, city tier by tier"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes, takeout named"
        }
       ]
      ],
      [
       [
        {
         "t": "Last tier (wet markets) Dec 31, 2025"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "China: Hainan"
        }
       ]
      ],
      [
       [
        {
         "t": "Special-zone ban",
         "href": "https://www.mee.gov.cn/ywgz/zcghtjdd/sthjzc/202212/t20221216_1008092.shtml"
        }
       ]
      ],
      [
       [
        {
         "t": "All non-degradable bags; biodegradable bags need a logo and trace code"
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
         "t": "Dec 1, 2020"
        }
       ]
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
         "t": "Ministerial ordinance",
         "href": "https://laws.e-gov.go.jp/law/418M60000740001"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic bags with handles must be charged, at least ¥1; bags of 50 µm or more, marine-biodegradable or 25% biomass are exempt"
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
         "t": "Jul 1, 2020"
        }
       ]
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
         "t": "Resource Recycling Act rules",
         "href": "https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=287435&efYd=20260622"
        }
       ]
      ],
      [
       [
        {
         "t": "Bags banned at large stores, supermarkets and convenience stores; restaurants may not give them free; paper and wet-food bags exempt"
        }
       ]
      ],
      [
       [
        {
         "t": "Partly: the Act appears to exempt takeout"
        }
       ]
      ],
      [
       [
        {
         "t": "Nov 24, 2022"
        }
       ]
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
         "t": "EPA notice on plastic shopping bags",
         "href": "https://gazette.nat.gov.tw/EG_FileManager/eguploadpub/eg032187/ch07/type3/gov60/num28/Eg.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "14 business types, chain fast food included, may not give plastic bags free; fines NT$1,200 to 6,000"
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
         "t": "Jan 1, 2018"
        }
       ]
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
         "t": "Decree 08/2022 art. 64",
         "href": "https://faolex.fao.org/docs/pdf/vie212268.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Making or importing non-biodegradable bags under 50 µm and 50 × 50 cm; all non-biodegradable bags after 2030"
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
         "t": "Jan 1, 2026; Dec 31, 2030"
        }
       ]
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
         "t": "KLHK Reg. P.75/2019",
         "href": "https://jdih.kemenkoinfra.go.id/dokumen/file/permen-lhk/p_75_2019_peta_jalan_sampah_menlhk.pdf"
        },
        {
         "t": "; Jakarta "
        },
        {
         "t": "Pergub 142/2019",
         "href": "https://jdih.jakarta.go.id/link/download-fulltext/3851"
        }
       ]
      ],
      [
       [
        {
         "t": "National: single-use plastic bags for retail and food service from 2030. Jakarta: malls, stores and markets must sell reusable bags instead"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes nationally; Jakarta partly"
        }
       ]
      ],
      [
       [
        {
         "t": "Jakarta 2020; national Jan 1, 2030"
        }
       ]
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
         "t": "State rules: "
        },
        {
         "t": "Penang",
         "href": "https://www.pgc.com.my/?p=2967"
        },
        {
         "t": ", "
        },
        {
         "t": "Perak",
         "href": "https://www.thestar.com.my/news/nation/2026/02/21/perak-urges-use-of-reusable-bags-ahead-of-ban-on-single-use-plastics"
        },
        {
         "t": ", federal territories"
        }
       ]
      ],
      [
       [
        {
         "t": "Penang and Perak ban single-use plastic bags, fast-food restaurants named in Penang; Kuala Lumpur, Putrajaya and Labuan ban petroleum-based bags"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes in Penang"
        }
       ]
      ],
      [
       [
        {
         "t": "Penang Sep 1, 2025; Perak Sep 1, 2026"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Philippines: Quezon City"
        }
       ]
      ],
      [
       [
        {
         "t": "Ordinance SP-2868",
         "href": "https://quezoncity.gov.ph/qc-to-resume-ban-on-plastic-bags-single-use-plastics/"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic bags at checkout, paper bags too from 2022"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes, fast-food chains named"
        }
       ]
      ],
      [
       [
        {
         "t": "Mar 1, 2021"
        }
       ]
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
         "t": "Sub-Decree 168",
         "href": "https://data.opendevelopmentmekong.net/dataset/ecf7d0e0-86b9-4982-af37-b206e6251e99/resource/ea9eeff5-78db-4ba9-b9c3-ad5135ba1d47/download/sub_decree_no_168__10.10.2017.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Bags under 30 µm or under 25 cm wide; supermarkets may not give bags free"
        }
       ]
      ],
      [
       [
        {
         "t": "Unclear"
        }
       ]
      ],
      [
       [
        {
         "t": "Oct 10, 2017"
        }
       ]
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
         "t": "PWM Rules, G.S.R. 571(E)",
         "href": "https://faolex.fao.org/docs/pdf/IND225108.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Carry bags under 120 µm; non-woven bags under 60 GSM; bags printed with maker and thickness"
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
         "t": "120 µm since Dec 31, 2022"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "India: Maharashtra, Tamil Nadu"
        }
       ]
      ],
      [
       [
        {
         "t": "Maharashtra notification",
         "href": "https://www.mpcb.gov.in/sites/default/files/plastic-waste/rules/plasticwasteenglish119102020.pdf"
        },
        {
         "t": "; "
        },
        {
         "t": "Tamil Nadu G.O. 84",
         "href": "https://api.sci.gov.in/supremecourt/2019/25774/25774_2019_8_1501_47917_Judgement_20-Oct-2023.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic bags at any thickness; Maharashtra includes non-woven PP, Tamil Nadu exempts compostable bags"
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
         "t": "2018; Jan 1, 2019"
        }
       ]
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
         "t": "Punjab regulations 2023",
         "href": "https://epd.punjab.gov.pk/system/files/Plastic%20Regulations-2023.pdf"
        },
        {
         "t": "; Sindh, Islamabad"
        }
       ]
      ],
      [
       [
        {
         "t": "Punjab: bags under 75 µm or 20% recycled content. Sindh and Islamabad: all plastic shopping bags"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes in Punjab"
        }
       ]
      ],
      [
       [
        {
         "t": "Punjab Jun 7, 2023; Sindh Jun 15, 2025"
        }
       ]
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
         "t": "Environment Conservation Act s 6A",
         "href": "http://bdlaws.minlaw.gov.bd/act-print-791.html"
        }
       ]
      ],
      [
       [
        {
         "t": "Polythene shopping bags of any kind; enforced at superstores since Oct 1, 2024"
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
         "t": "2002"
        }
       ]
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
         "t": "National Environmental Act orders",
         "href": "https://www.documents.gov.lk/view/extra-gazettes/2017/9/2034-33_E.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Polythene of 20 µm or less; since Nov 1, 2025 no trader may give handled film bags free"
        }
       ]
      ],
      [
       [
        {
         "t": "Unclear"
        }
       ]
      ],
      [
       [
        {
         "t": "2017; Nov 1, 2025"
        }
       ]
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
         "t": "Plastic Bag Directive 2082"
        }
       ]
      ],
      [
       [
        {
         "t": "Bags under 40 µm; makers must collect 10% of what they sell"
        }
       ]
      ],
      [
       [
        {
         "t": "Unclear"
        }
       ]
      ],
      [
       [
        {
         "t": "Apr 1, 2026"
        }
       ]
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
         "t": "Government Resolution 189",
         "href": "https://faolex.fao.org/docs/pdf/mon214991.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Single-use film bags of 35 µm or less in trade and services"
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
         "t": "Mar 1, 2019"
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
     "t": "Singapore charges at large supermarkets only. Thailand has no binding bag law outside national parks. Kazakhstan covers bags under its producer-responsibility scheme. Laos and Uzbekistan have no bag rule, and Myanmar's are city bans that are widely ignored."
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
         "t": "Rule applies"
        }
       ]
      ],
      [
       [
        {
         "t": "Reaches takeout"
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
         "t": " Polythene shopping bag ban under Environment Conservation Act s.6A · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Superstore alternative-bag duty · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " 2024 enforcement drive: superstores then kitchen markets"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "bdlaws.minlaw.gov.bd",
         "href": "http://bdlaws.minlaw.gov.bd/act-print-791.html"
        }
       ]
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
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Sub-Decree on Plastic Bag Management · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Sub-Decree 168: cost of bags shown to consumers"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "data.opendevelopmentmekong.net",
         "href": "https://data.opendevelopmentmekong.net/dataset/ecf7d0e0-86b9-4982-af37-b206e6251e99/resource/ea9eeff5-78db-4ba9-b9c3-ad5135ba1d47/download/sub_decree_no_168__10.10.2017.pdf"
        }
       ]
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
         "t": " Ultra-thin plastic shopping bag ban; Non-degradable plastic bag ban by city tier; Solid Waste Law single-use plastics duty; Hainan ban on single-use non-degradable plastic products · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Paid use of plastic shopping bags at retail venues · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " 14th Five-Year Plastic Pollution Action Plan"
        }
       ]
      ],
      [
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
         "t": "ndrc.gov.cn",
         "href": "https://www.ndrc.gov.cn/xxgk/zcfb/fzggwl/200805/t20080528_960713.html"
        }
       ]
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
         "t": " PWM Rules 2021 - carry bag thickness floor; PWM Rules 2021 - non-woven carry bag GSM floor; Maharashtra Plastic and Thermocol Products Notification 2018; Tamil Nadu use-and-throw plastics ban · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " PWM Rules Schedule II EPR guidelines · "
        },
        {
         "t": "Marking:",
         "b": 1
        },
        {
         "t": " PWM Rules 2016 rule 11 marking · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Reusable-bag floor via non-woven GSM and thickness rules"
        }
       ]
      ],
      [
       [
        {
         "t": "Mar 31, 2028: Category II recycled-content target rises to 20%"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/IND225108.pdf"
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
         "t": " Producer waste-reduction roadmap; Jakarta environmentally friendly shopping bag duty; Bali single-use plastic limits · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Jakarta reusable shopping bag definition"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2030: use ban effective"
        }
       ]
      ],
      [
       [
        {
         "t": "jdih.kemenkoinfra.go.id",
         "href": "https://jdih.kemenkoinfra.go.id/dokumen/file/permen-lhk/p_75_2019_peta_jalan_sampah_menlhk.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "jdih.jakarta.go.id",
         "href": "https://jdih.jakarta.go.id/link/download-fulltext/3851"
        }
       ]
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
         "t": " Mandatory charge for plastic shopping bags · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Containers and Packaging Recycling Act: retailer bag fees · "
        },
        {
         "t": "Marking:",
         "b": 1
        },
        {
         "t": " Exempt-bag labelling and March 2026 relaxation"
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
         "t": "laws.e-gov.go.jp",
         "href": "https://laws.e-gov.go.jp/law/418M60000740001"
        },
        {
         "t": " · "
        },
        {
         "t": "env.go.jp",
         "href": "https://www.env.go.jp/content/000389920.pdf"
        }
       ]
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
         "t": "No"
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
         "t": " Extended producer obligations product list"
        }
       ]
      ],
      [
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
         "t": " Penang No Single-Use Plastic bag ban; Perak single-use plastic carrier bag ban; Federal Territories petroleum-based plastic bag ban and 20 sen charge · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Selangor 20 sen plastic bag pollution charge"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "pgc.com.my",
         "href": "https://www.pgc.com.my/?p=2967"
        },
        {
         "t": " · "
        },
        {
         "t": "pardocs.sinarproject.org",
         "href": "https://pardocs.sinarproject.org/documents/2020-november-december-parliamentary-session/oral-questions-soalan-lisan/2020-11-30-parliamentary-replies/20201130-p14m3p2-soalan-lisan-21.pdf"
        }
       ]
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
         "t": " Government Resolution 189 banning single-use synthetic film bags"
        }
       ]
      ],
      [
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
         "href": "https://faolex.fao.org/docs/pdf/mon214991.pdf"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Myanmar"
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
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Yangon polythene bag ban; Mandalay and Naypyitaw polythene bag bans · Not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "phys.org",
         "href": "https://phys.org/news/2011-04-myanmar-main-city-plastic-bags.html"
        },
        {
         "t": " · "
        },
        {
         "t": "bnionline.net",
         "href": "https://www.bnionline.net/en/node/3970"
        }
       ]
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
         "t": "In part"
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
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " Plastic Bag Directive 2082 · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Directive 2082 producer collection duty · "
        },
        {
         "t": "Marking:",
         "b": 1
        },
        {
         "t": " Directive 2082 marking"
        }
       ]
      ],
      [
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
         "href": "http://english.ratopati.com/story/57969/strict-guidelines-on-plastics-what-are-the-provisions-in-the-standards"
        }
       ]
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
         "t": " Pak-EPA Ban on Polythene Bags Regulations 2019; Sindh ban on plastic shopping bags; Punjab Single-Use Plastic Products Regulations 2023"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "enviliance.com",
         "href": "https://enviliance.com/regions/south-asia/pk/report_4214"
        },
        {
         "t": " · "
        },
        {
         "t": "profit.pakistantoday.com.pk",
         "href": "https://profit.pakistantoday.com.pk/2025/05/29/sindh-clarifies-plastic-ban-applies-only-to-shopping-bags"
        }
       ]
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
         "t": " Quezon City plastic bag ban · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Extended Producer Responsibility Act: plastic bags"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 31, 2026: 60% recovery/offset target for 2026 footprint"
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
         "href": "https://quezoncity.gov.ph/qc-to-resume-ban-on-plastic-bags-single-use-plastics/"
        }
       ]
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
         "t": "No"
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
         "t": " Disposable carrier bag charge · "
        },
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
         "href": "https://www.nea.gov.sg/our-services/waste-management/disposable-carrier-bag-charge"
        },
        {
         "t": " · "
        },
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
         "t": " Single-use bag ban at large stores and general retailers · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " No free single-use bags at restaurants, bakeries and other retail · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " EPR for synthetic-resin bags · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Bag refund or own-bag discount"
        }
       ]
      ],
      [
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
         "href": "https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=287435&efYd=20260622"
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
         "t": " National Environmental Act order on thin polythene; National Environmental Act order on HDPE bags · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Consumer Affairs Authority Direction No. 95 - no free shopping bags · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " No-free-bag charge as a reuse lever"
        }
       ]
      ],
      [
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
         "href": "https://documents.gov.lk/view/extra-gazettes/2025/10/2456-41_E.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "documents.gov.lk",
         "href": "https://www.documents.gov.lk/view/extra-gazettes/2017/9/2034-33_E.pdf"
        }
       ]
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
         "t": " Restrictions on plastic shopping bags · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Dual-use garbage bags in pay-per-bag cities; Draft amendment re-basing the bag notice on the Resource Circulation… (proposed)"
        }
       ]
      ],
      [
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
         "href": "https://gazette.nat.gov.tw/EG_FileManager/eguploadpub/eg032187/ch07/type3/gov60/num28/Eg.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "gazette.nat.gov.tw",
         "href": "https://gazette.nat.gov.tw/egFront/detail.do?metaid=168796&log=detailLog"
        }
       ]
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
         "t": " National parks ban on single-use plastics · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Draft Sustainable Packaging Management Act (proposed)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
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
         "href": "https://www.pcd.go.th/wp-content/uploads/2024/03/pcdnew-2024-03-18_04-37-26_350767.pdf"
        }
       ]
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
         "t": " Production and import ban on small thin non-biodegradable bags; No non-biodegradable bags at malls, supermarkets, hotels and tourist…; Hanoi plastic-reduction resolution · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Environmental protection tax on plastic bags · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Waste-treatment contribution on non-biodegradable bags"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: no-free-bags duty for markets and convenience stores"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/vie212268.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "static.luatvietnam.vn",
         "href": "https://static.luatvietnam.vn/tai-file-van-ban-hop-nhat-01-vbhn-vpqh-229974-d5/uploaded/VIETLAWFILE/2022/9/01_VBHN-VPQH_2021_210922112216.pdf.aspx"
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
     "t": "No rule on carryout bags found: Laos, Uzbekistan."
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
     "t": "Latin America bans and taxes at the same time. Chile bans plastic commerce bags outright, Uruguay allows only certified compostable bags, and Peru, Colombia and Ecuador tax every bag handed out. Central America north of Costa Rica, Trinidad and Venezuela have no bag rule."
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
         "t": "What's banned or required"
        }
       ]
      ],
      [
       [
        {
         "t": "Takeout"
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
         "t": "Chile"
        }
       ]
      ],
      [
       [
        {
         "t": "Ley 21.100",
         "href": "https://www.bcn.cl/leychile/navegar?idNorma=1121380"
        }
       ]
      ],
      [
       [
        {
         "t": "Petroleum-based plastic bags at any shop, free or sold, online delivery included"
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
         "t": "Large firms Feb 3, 2019; all Aug 3, 2020"
        }
       ]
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
         "t": "Ley 19.655 and Decreto 3/019",
         "href": "https://www.impo.com.uy/bases/decretos/3-2019"
        }
       ]
      ],
      [
       [
        {
         "t": "Only certified compostable or biodegradable bags, never free; shops must also sell reusable bags (non-woven at least 60 g/m²)"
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
         "t": "Jun 30, 2019"
        }
       ]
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
         "t": "Ley 30884",
         "href": "https://www.gob.pe/institucion/congreso-de-la-republica/normas-legales/1122664-30884"
        }
       ]
      ],
      [
       [
        {
         "t": "Bags under 50 µm or 900 cm² (2019); all non-reusable polymer bags (2021); bags charged at least market price"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes, service businesses included"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 19, 2021"
        }
       ]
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
         "t": "Ley 2232 of 2022",
         "href": "https://www.minambiente.gov.co/wp-content/uploads/2024/07/LEY-2232-DE-07-DE-JULIO-DE-2022.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Single-use plastic bags at the till unless reusable; bags for takeout liquids from 2030"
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
         "t": "Jul 8, 2024"
        }
       ]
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
         "t": "Plastics law 2020",
         "href": "https://faolex.fao.org/docs/pdf/ecu200078.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Carry bags need 60% recycled content; no free bags in shops or home delivery; oxo bags banned"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes, franchisees named"
        }
       ]
      ],
      [
       [
        {
         "t": "60% from Dec 21, 2024"
        }
       ]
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
         "t": "Ley 9786",
         "href": "https://www.binasss.sa.cr/opac-ms/media/digitales/Ley%20para%20combatir%20la%20contaminaci%c3%b3n%20por%20pl%c3%a1stico%20y%20proteger%20el%20ambiente.pdf"
        },
        {
         "t": " art. 4"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic bags at shops unless certified low-impact reusable"
        }
       ]
      ],
      [
       [
        {
         "t": "Unclear"
        }
       ]
      ],
      [
       [
        {
         "t": "Aug 20, 2024 (secondary)"
        }
       ]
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
         "t": "Ley 1 of 2018",
         "href": "https://faolex.fao.org/docs/pdf/pan189936.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Polyethylene bags in supermarkets and shops; reusable bags instead"
        }
       ]
      ],
      [
       [
        {
         "t": "Unclear"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 20, 2020"
        }
       ]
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
         "t": "Ley 5414/2015",
         "href": "https://faolex.fao.org/docs/pdf/par159671.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Single-use polyethylene bags replaced by certified reusable, recycled or biodegradable bags"
        }
       ]
      ],
      [
       [
        {
         "t": "Unclear"
        }
       ]
      ],
      [
       [
        {
         "t": "Nov 1, 2021"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Argentina: Buenos Aires"
        }
       ]
      ],
      [
       [
        {
         "t": "Province Ley 13.868",
         "href": "https://normas.gba.gob.ar/ar-b/ley/2008/13868/2999"
        },
        {
         "t": "; "
        },
        {
         "t": "City Res. 29/APRA/2018",
         "href": "https://boletinoficial.buenosaires.gob.ar/normativaba/norma/398943"
        }
       ]
      ],
      [
       [
        {
         "t": "Province: polyethylene bags in shops. City: plastic bags at supermarkets only"
        }
       ]
      ],
      [
       [
        {
         "t": "Partly in the province; no in the city"
        }
       ]
      ],
      [
       [
        {
         "t": "2010; 2018"
        }
       ]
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
         "t": "Rio de Janeiro state Lei 5.502",
         "href": "https://faolex.fao.org/docs/pdf/bra179221.pdf"
        },
        {
         "t": "; "
        },
        {
         "t": "São Paulo city Lei 15.374",
         "href": "https://legislacao.prefeitura.sp.gov.br/leis/lei-15374-de-18-de-maio-de-2011"
        },
        {
         "t": "; Brasília Lei 6.864/2021"
        }
       ]
      ],
      [
       [
        {
         "t": "Rio: PE and PP bags, replaced by bags over 51% renewable. São Paulo: plastic bags. Brasília: only biodegradable or compostable bags"
        }
       ]
      ],
      [
       [
        {
         "t": "Unclear"
        }
       ]
      ],
      [
       [
        {
         "t": "Rio 2019; São Paulo 2015; Brasília 2022"
        }
       ]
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
         "t": "Ley 98-25",
         "href": "https://dgii.gov.do/legislacion/leyesTributarias/Documents/Leyes%20de%20Instituciones%20y%20Fondos%20de%20Terceros/98-25.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "No free plastic bags; bag makers must join a take-back scheme"
        }
       ]
      ],
      [
       [
        {
         "t": "Unclear"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 16, 2026"
        }
       ]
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
         "t": "Control of Plastic Pollution Act 2019",
         "href": "https://elaw.org/wp-content/uploads/archive/attachments/publicresource/BS_20Dec2019.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Non-compostable checkout bags; compostable bags sold for $0.25 to $1.00"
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
         "t": "Jul 1, 2020"
        }
       ]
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
         "t": "Control of Disposable Plastics Act 2019",
         "href": "https://faolex.fao.org/docs/pdf/bar218853.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Petroleum-based single-use plastic bags"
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
         "t": "Apr 1, 2020"
        }
       ]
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
         "t": "Pollution from Plastics Regulations",
         "href": "https://faolex.fao.org/docs/pdf/BLZ223187.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Single-use plastic carrier bags"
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
         "t": "Sale banned Feb 28, 2022"
        }
       ]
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
         "t": "Plastic Packaging Prohibition Order",
         "href": "https://www.nepa.gov.jm/sites/default/files/2019-11/Proc_2_Plastic_Packaging.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "PE and PP bags up to 60 µm, compostable included"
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
     "t": "Bolivia couldn't be confirmed; La Paz runs campaigns only."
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
         "t": "Rule applies"
        }
       ]
      ],
      [
       [
        {
         "t": "Reaches takeout"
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
         "t": " CABA Ley 3.147 and Resolución 29/APRA/2018; Buenos Aires Province Ley 13.868"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "boletinoficial.buenosaires.gob.ar",
         "href": "https://boletinoficial.buenosaires.gob.ar/normativaba/norma/398943"
        },
        {
         "t": " · "
        },
        {
         "t": "normas.gba.gob.ar",
         "href": "https://normas.gba.gob.ar/ar-b/ley/2008/13868/2999"
        }
       ]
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
         "t": " Environmental Protection Act, 2019, s. 7 · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Same Act, s. 9"
        }
       ]
      ],
      [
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
         "t": " Control of Disposable Plastics Act, 2019 as amended by Act 2019-60"
        }
       ]
      ],
      [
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
         "href": "https://faolex.fao.org/docs/pdf/bar218853.pdf"
        }
       ]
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
         "t": "Also:",
         "b": 1
        },
        {
         "t": " La Paz Departmental Decree 175 · Not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "prensamercosur.org",
         "href": "https://prensamercosur.org/2025/08/29/gobernacion-de-la-paz-emite-decreto-sobre-la-reduccion-de-bolsas-y-envases-plasticas/"
        }
       ]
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
         "t": " São Paulo city Lei 15.374/2011 and Decreto 55.827/2015; Distrito Federal Lei 6.864/2021; Rio de Janeiro state Lei 5.502/2009 as amended by Lei 8.006/2018 · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Rio de Janeiro state reusable bag standard"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "legislacao.prefeitura.sp.gov.br",
         "href": "https://legislacao.prefeitura.sp.gov.br/leis/lei-15374-de-18-de-maio-de-2011"
        },
        {
         "t": " · "
        },
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/bra179221.pdf"
        }
       ]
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
         "t": " Ley 21.100"
        }
       ]
      ],
      [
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
         "href": "https://www.bcn.cl/leychile/navegar?idNorma=1121380"
        }
       ]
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
         "t": " Ley 2232 de 2022, art. 5 num. 1 · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Impuesto nacional al consumo de bolsas plásticas · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Reusable bag standard for the bag tax exclusion"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: new CPI-indexed rate applies"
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
         "t": "cijuf.org.co",
         "href": "https://cijuf.org.co/sites/cijuf.org.co/files/normatividad/2025/Circular%20000005%20de%2016-12-2025.pdf"
        }
       ]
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
         "t": "Yes"
        }
       ]
      ],
      [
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
         "t": " Ley 9786, art. 4 · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Ley 9786, art. 10"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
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
         "t": " Ley 225-20 art. 163 as added by Ley 98-25 · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Ley 98-25 art. 27 · "
        },
        {
         "t": "Producer responsibility:",
         "b": 1
        },
        {
         "t": " Ley 98-25 art. 26"
        }
       ]
      ],
      [
       [
        {
         "t": "Dec 16, 2026: approx. 12 months after entry into force; exact day depends on publication rules"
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
         "t": " Same law: oxo-degradable bags and bags in protected areas · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Same law: no free single-use plastic items · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " ICE on plastic bags · "
        },
        {
         "t": "Recycled content:",
         "b": 1
        },
        {
         "t": " Ley Orgánica para la Racionalización, Reutilización y Reducción de…"
        }
       ]
      ],
      [
       [
        {
         "t": "Jan 1, 2027: SRI publishes the CPI-adjusted rate each December for the next year"
        }
       ]
      ],
      [
       [
        {
         "t": "expreso.ec",
         "href": "https://www.expreso.ec/uploads/files/2025/12/30/NAC-DGERCGC25-00000040.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "guayaquil.gob.ec",
         "href": "https://www.guayaquil.gob.ec/wp-content/uploads/2022/11/ley-organica-racionalizacion.pdf"
        }
       ]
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
         "href": "https://www.nepa.gov.jm/sites/default/files/2019-11/Proc_2_Plastic_Packaging.pdf"
        }
       ]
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
         "t": " Ley 1 de 19 de enero de 2018; Resolución DM-0496-2025 · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Ley 1 de 2018"
        }
       ]
      ],
      [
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
         "href": "https://faolex.fao.org/docs/pdf/pan189936.pdf"
        },
        {
         "t": " · "
        },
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
         "t": "Paraguay"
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
         "t": " Ley 5414/2015 and Decreto 5537/2016 · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Certified reusable bag"
        }
       ]
      ],
      [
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
         "href": "https://faolex.fao.org/docs/pdf/par159671.pdf"
        },
        {
         "t": " · "
        },
        {
         "t": "intn.gov.py",
         "href": "https://intn.gov.py/wp-content/uploads/2026/06/ONC-RE-012-Reglamento-Especifico-para-Certificacion-de-Bolsas-de-Polietileno-Rev.11.pdf"
        }
       ]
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
         "t": " Ley 30884 art. 3 · "
        },
        {
         "t": "Charge:",
         "b": 1
        },
        {
         "t": " Ley 30884 art. 2.2 · "
        },
        {
         "t": "Tax:",
         "b": 1
        },
        {
         "t": " Impuesto al consumo de las bolsas de plástico · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Ley 30884 art. 2.1"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "gob.pe",
         "href": "https://www.gob.pe/institucion/congreso-de-la-republica/normas-legales/1122664-30884"
        },
        {
         "t": " · "
        },
        {
         "t": "orientacion.sunat.gob.pe",
         "href": "https://orientacion.sunat.gob.pe/7282-03-monto"
        }
       ]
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
         "t": " Ley 19.655 and Decreto 3/019 · "
        },
        {
         "t": "Reuse duty:",
         "b": 1
        },
        {
         "t": " Ley 19.655 art. 7 · "
        },
        {
         "t": "Marking:",
         "b": 1
        },
        {
         "t": " Decreto 3/019 bag labelling and certification"
        }
       ]
      ],
      [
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
         "href": "https://www.impo.com.uy/bases/decretos/3-2019"
        },
        {
         "t": " · "
        },
        {
         "t": "impo.com.uy",
         "href": "https://www.impo.com.uy/bases/leyes/19655-2018"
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
     "t": "No rule on carryout bags found: El Salvador, Guatemala, Honduras, Nicaragua, Trinidad and Tobago, Venezuela."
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
     "t": "Australia has no national bag rule; every state and territory has its own. Western Australia, South Australia and the ACT ban plastic carry bags with handles at any thickness, so a thick \"reusable\" film bag is illegal there too. Compostable bags are banned in New South Wales, Victoria, Western Australia, New Zealand and Samoa, but allowed if certified elsewhere."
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
         "t": "What's banned or required"
        }
       ]
      ],
      [
       [
        {
         "t": "Takeout"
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
         "t": "Western Australia"
        }
       ]
      ],
      [
       [
        {
         "t": "Prohibited Plastics Regulations",
         "href": "https://faolex.fao.org/docs/pdf/wa212677.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Carry bags with handles made wholly or partly of plastic, any thickness, compostable and plastic-laminated paper included; fine up to A$5,000"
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
         "t": "South Australia"
        }
       ]
      ],
      [
       [
        {
         "t": "Single-use Plastic Products Regulations",
         "href": "https://www.legislation.sa.gov.au/_legislation-documents/lz/c/r/single-use-and-other-plastic-products-waste-avoidance-regulations-2021/current/2021.19.un.rtf"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic bags with handles of any thickness; certified compostable bags allowed if labelled"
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
         "t": "Sep 1, 2024"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "ACT"
        }
       ]
      ],
      [
       [
        {
         "t": "Circular Economy Regulation 2023",
         "href": "https://legislation.act.gov.au/DownloadFile/sl/2023-27/current/PDF/2023-27.PDF"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic bags with handles of any thickness, plastic-laminated paper included; certified compostable bags allowed"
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
         "t": "Queensland"
        }
       ]
      ],
      [
       [
        {
         "t": "Waste Reduction and Recycling Regulation 2023 s 28",
         "href": "https://www.legislation.qld.gov.au/view/whole/xml/inforce/current/sl-2023-0127"
        }
       ]
      ],
      [
       [
        {
         "t": "Bags under 35 µm; thicker film bags only if good for 125 uses at 10 kg and 80% recycled"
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
         "t": "2018; thick-bag rule Sep 1, 2023"
        }
       ]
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
         "t": "Plastic Reduction and Circular Economy Act 2021",
         "href": "https://www.epa.nsw.gov.au/Your-environment/Plastics/About-the-bans"
        }
       ]
      ],
      [
       [
        {
         "t": "Bags with handles of 35 µm or less, compostable included; all plastic bags with handles planned from 2028"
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
         "t": "Victoria"
        }
       ]
      ],
      [
       [
        {
         "t": "EPA plastic bag ban",
         "href": "https://www.epa.vic.gov.au/plastic-bags"
        }
       ]
      ],
      [
       [
        {
         "t": "Bags with handles of 35 µm or less, compostable included"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes, restaurants named"
        }
       ]
      ],
      [
       [
        {
         "t": "Nov 1, 2019"
        }
       ]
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
         "t": "Plastic Shopping Bags Ban Act 2013",
         "href": "https://www.legislation.tas.gov.au/view/whole/html/inforce/current/act-2013-014"
        }
       ]
      ],
      [
       [
        {
         "t": "Polyethylene bags with handles under 35 µm; certified compostable exempt"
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
         "t": "Nov 1, 2013"
        }
       ]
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
         "t": "Beverage Containers and Plastic Bags Act",
         "href": "https://legislation.nt.gov.au/en/Legislation/ENVIRONMENT-PROTECTION-BEVERAGE-CONTAINERS-AND-PLASTIC-BAGS-ACT-2011"
        }
       ]
      ],
      [
       [
        {
         "t": "Lightweight bags under 35 µm; certified compostable exempt"
        }
       ]
      ],
      [
       [
        {
         "t": "Unclear"
        }
       ]
      ],
      [
       [
        {
         "t": "Sep 1, 2011"
        }
       ]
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
         "t": "Plastic Shopping Bags Regulations 2018",
         "href": "https://www.legislation.govt.nz/secondary-legislation/pco-drafted/2018/270/en/latest/"
        }
       ]
      ],
      [
       [
        {
         "t": "New plastic bags with handles under 70 µm, compostable included; produce bags from Jul 1, 2023"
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
         "t": "Jul 1, 2019"
        }
       ]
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
         "t": "Environment Management (Budget Amendment) Act 2019",
         "href": "https://parliament.gov.fj/wp-content/uploads/2019/06/Bill-19%E2%80%94Environment-Management-Budget-Amendment.pdf"
        },
        {
         "t": " s 45A"
        }
       ]
      ],
      [
       [
        {
         "t": "Polyethylene carry bags under 50 µm; fines up to F$150,000"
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
         "t": "Jan 1, 2020"
        }
       ]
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
         "t": "Waste (Plastic Bag) Management Regulation 2018",
         "href": "https://leap.unep.org/sites/default/files/2024-10/15%20Samoa%20PUBLIC%20NOTICE%20PLASTIC%20PROHIBITION%20%28BAN%29%202019.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Thin plastic shopping and packing bags, starch-based biodegradable included"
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
         "t": "Jan 30, 2019"
        }
       ]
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
         "t": "Waste Management Regulations Order 15 of 2018",
         "href": "https://environment.gov.vu/images/Environmental.Protection/Official-Gazette-No.-10-of-2018-dated-2-February-2018.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "Polyethylene bags under 35 µm in trade, except for meat and fish"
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
         "t": "Jul 1, 2018"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Papua New Guinea"
        }
       ]
      ],
      [
       [
        {
         "t": "Import and manufacture ban"
        }
       ]
      ],
      [
       [
        {
         "t": "Non-biodegradable plastic shopping bags; status of the 2018 full ban unconfirmed"
        }
       ]
      ],
      [
       [
        {
         "t": "Unclear"
        }
       ]
      ],
      [
       [
        {
         "t": "2016"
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
     "t": "Western Australia, South Australia and the ACT accept non-woven PP bags only with sewn seams and fabric of at least 90 g/m²."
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
         "t": "Rule applies"
        }
       ]
      ],
      [
       [
        {
         "t": "Reaches takeout"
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
         "t": " ACT ban on plastic shopping bags · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " ACT reusable bag fabric standard"
        }
       ]
      ],
      [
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
         "href": "https://legislation.act.gov.au/DownloadFile/sl/2023-27/current/PDF/2023-27.PDF"
        }
       ]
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
         "t": " Environment Management Act 2019: s 45A plastic bag ban"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "parliament.gov.fj",
         "href": "https://parliament.gov.fj/wp-content/uploads/2019/06/Bill-19%E2%80%94Environment-Management-Budget-Amendment.pdf"
        }
       ]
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
         "t": " Plastic Reduction and Circular Economy Act 2021: lightweight plastic…"
        }
       ]
      ],
      [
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
         "href": "https://www.epa.nsw.gov.au/Your-environment/Plastics/About-the-bans"
        }
       ]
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
         "t": " Waste Minimisation Regulations 2018; Waste Minimisation Regulations 2022; NZ 2022 Regulations"
        }
       ]
      ],
      [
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
         "href": "https://www.legislation.govt.nz/secondary-legislation/pco-drafted/2018/270/en/latest/"
        },
        {
         "t": " · "
        },
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/nze208678.pdf"
        }
       ]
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
         "t": "Yes"
        }
       ]
      ],
      [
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
         "t": " Environment Protection Act 2011, Part 3"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.nt.gov.au",
         "href": "https://legislation.nt.gov.au/en/Legislation/ENVIRONMENT-PROTECTION-BEVERAGE-CONTAINERS-AND-PLASTIC-BAGS-ACT-2011"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Papua New Guinea"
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
         "t": "Ban:",
         "b": 1
        },
        {
         "t": " PNG ban on non-biodegradable plastic shopping bags · Not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "rnz.co.nz",
         "href": "https://www.rnz.co.nz/international/pacific-news/295150/ban-on-plastic-bags-begins-in-png"
        }
       ]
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
         "t": " Waste Reduction and Recycling Act 2011 Ch 3 Pt 3A: banned plastic…; Waste Reduction and Recycling Regulation 2023 s 28: thicker plastic… · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " Reusable-bag durability and recycled-content standard"
        }
       ]
      ],
      [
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
         "href": "https://www.legislation.qld.gov.au/view/whole/xml/inforce/current/act-2011-031"
        },
        {
         "t": " · "
        },
        {
         "t": "legislation.qld.gov.au",
         "href": "https://www.legislation.qld.gov.au/view/whole/xml/inforce/current/sl-2023-0127"
        }
       ]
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
         "t": " Waste Management Regulation 2018"
        }
       ]
      ],
      [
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
         "t": " Single-use and Other Plastic Products Regulations 2021: plastic…; SA Regulations: plastic barrier bags · "
        },
        {
         "t": "Marking:",
         "b": 1
        },
        {
         "t": " SA compostable bag labelling · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " SA reusable bag fabric standard"
        }
       ]
      ],
      [
       [
        {
         "t": "Sep 1, 2027: ban extends to barrier bags for unpackaged dairy, meat, poultry and fish"
        }
       ]
      ],
      [
       [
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
         "t": " Plastic Shopping Bags Ban Act 2013"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.tas.gov.au",
         "href": "https://www.legislation.tas.gov.au/view/whole/html/inforce/current/act-2013-014"
        }
       ]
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
         "t": " Waste Management Regulations Order No. 15 of 2018: single use…"
        }
       ]
      ],
      [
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
         "t": " Victoria plastic bag ban"
        }
       ]
      ],
      [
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
         "href": "https://www.epa.vic.gov.au/plastic-bags"
        }
       ]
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
         "t": " Environmental Protection Regulations 2018: prescribed plastic bags; WA Prohibited Plastics Regs: plastic produce bags · "
        },
        {
         "t": "Also:",
         "b": 1
        },
        {
         "t": " WA reusable bag fabric standard"
        }
       ]
      ],
      [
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
         "href": "https://faolex.fao.org/docs/pdf/wa212677.pdf"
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
     "t": "No rule on carryout bags found: Australia (federal)."
    }
   ]
  },
  {
   "k": "h",
   "level": 2,
   "text": "Charges, levies and taxes"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Who keeps the money matters more than the rate. Where the seller keeps a charge, it is a price floor the brand can pass through. Where it's a state levy, the outlet must collect, record and remit it, and in a franchise system that outlet is the franchisee. Rates are in local currency; check them before you budget."
    }
   ]
  },
  {
   "k": "h",
   "level": 3,
   "text": "State levies the outlet collects and remits"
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
         "t": "Bags charged"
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
         "t": "Paid to"
        }
       ]
      ],
      [
       [
        {
         "t": "Takeout"
        }
       ]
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
         "t": "Plastic carrier bags ("
        },
        {
         "t": "S.I. 698/2023",
         "href": "https://www.irishstatutebook.ie/eli/2023/si/698/made/en/html"
        },
        {
         "t": ")"
        }
       ]
      ],
      [
       [
        {
         "t": "€0.22"
        }
       ]
      ],
      [
       [
        {
         "t": "Revenue"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes, except very light bags holding unpackaged cooked food"
        }
       ]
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
         "t": "Bags of any material priced £5 or less"
        }
       ]
      ],
      [
       [
        {
         "t": "25p minimum"
        }
       ]
      ],
      [
       [
        {
         "t": "DAERA"
        }
       ]
      ],
      [
       [
        {
         "t": "Hot food to eat off the premises is exempt"
        }
       ]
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
         "t": "Plastic bags of any thickness, except certified compostable"
        }
       ]
      ],
      [
       [
        {
         "t": "€0.07 plus VAT"
        }
       ]
      ],
      [
       [
        {
         "t": "Tax authority, then the recycling agency"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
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
         "t": "Light plastic bags (50 µm or less) ("
        },
        {
         "t": "Lei 82-D/2014",
         "href": "https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/legislacao/diplomas_legislativos/Documents/Lei_82D_2014.pdf"
        },
        {
         "t": ")"
        }
       ]
      ],
      [
       [
        {
         "t": "€0.08 plus VAT, itemised"
        }
       ]
      ],
      [
       [
        {
         "t": "The state"
        }
       ]
      ],
      [
       [
        {
         "t": "Partly: bags in contact with food are exempt"
        }
       ]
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
         "t": "Plastic bags of any thickness ("
        },
        {
         "t": "Dz.U. 2025 poz. 870",
         "href": "https://api.sejm.gov.pl/eli/acts/DU/2025/870/text.pdf"
        },
        {
         "t": ")"
        }
       ]
      ],
      [
       [
        {
         "t": "PLN 0.20"
        }
       ]
      ],
      [
       [
        {
         "t": "The voivodeship marshal, quarterly"
        }
       ]
      ],
      [
       [
        {
         "t": "Unclear"
        }
       ]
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
         "t": "Plastic shopping bags ("
        },
        {
         "t": "GEKAP 2026",
         "href": "https://webdosya.csb.gov.tr/v2/cygm/2025/12/TBL-33123gekap-20261-2-20251230105416.pdf"
        },
        {
         "t": ")"
        }
       ]
      ],
      [
       [
        {
         "t": "TRY 1.07, on top of the TRY 1.00 till price"
        }
       ]
      ],
      [
       [
        {
         "t": "The state"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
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
         "t": "20 to 50 µm bags at large food chains"
        }
       ]
      ],
      [
       [
        {
         "t": "ILS 0.10"
        }
       ]
      ],
      [
       [
        {
         "t": "Cleanliness fund"
        }
       ]
      ],
      [
       [
        {
         "t": "No"
        }
       ]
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
         "t": "Every plastic bag handed out ("
        },
        {
         "t": "SUNAT",
         "href": "https://orientacion.sunat.gob.pe/7282-03-monto"
        },
        {
         "t": ")"
        }
       ]
      ],
      [
       [
        {
         "t": "PEN 0.50"
        }
       ]
      ],
      [
       [
        {
         "t": "SUNAT"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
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
         "t": "Every plastic bag handed out, unless certified reusable ("
        },
        {
         "t": "DIAN",
         "href": "https://normograma.dian.gov.co/dian/compilacion/docs/oficio_dian_6073_2026.htm"
        },
        {
         "t": ")"
        }
       ]
      ],
      [
       [
        {
         "t": "COP 73 in 2026, indexed each Jan 1"
        }
       ]
      ],
      [
       [
        {
         "t": "DIAN"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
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
         "t": "Plastic carry bags ("
        },
        {
         "t": "SRI",
         "href": "https://ccq.ec/wp-content/uploads/2023/12/NAC-DGERCGC23-00000038.pdf"
        },
        {
         "t": ")"
        }
       ]
      ],
      [
       [
        {
         "t": "USD 0.08; half for compostable"
        }
       ]
      ],
      [
       [
        {
         "t": "SRI; franchisees named as collectors"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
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
         "t": "Biodegradable bags, the only ones allowed"
        }
       ]
      ],
      [
       [
        {
         "t": "MKD 15"
        }
       ]
      ],
      [
       [
        {
         "t": "The state"
        }
       ]
      ],
      [
       [
        {
         "t": "Unclear"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Chicago"
        }
       ]
      ],
      [
       [
        {
         "t": "Paper and plastic checkout bags"
        }
       ]
      ],
      [
       [
        {
         "t": "15¢; store keeps 1¢"
        }
       ]
      ],
      [
       [
        {
         "t": "The city"
        }
       ]
      ],
      [
       [
        {
         "t": "No"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "DC"
        }
       ]
      ],
      [
       [
        {
         "t": "Disposable bags ("
        },
        {
         "t": "DC Code 8-102.03",
         "href": "https://code.dccouncil.gov/us/dc/council/code/sections/8-102.03"
        },
        {
         "t": ")"
        }
       ]
      ],
      [
       [
        {
         "t": "5¢; store keeps 1¢"
        }
       ]
      ],
      [
       [
        {
         "t": "Anacostia River fund"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic yes since Oct 1, 2025; paper no"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Montgomery County, MD"
        }
       ]
      ],
      [
       [
        {
         "t": "Paper bags"
        }
       ]
      ],
      [
       [
        {
         "t": "10¢; store keeps 5¢"
        }
       ]
      ],
      [
       [
        {
         "t": "The county"
        }
       ]
      ],
      [
       [
        {
         "t": "No"
        }
       ]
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
         "t": "Paper bags over 30 lb basis weight"
        }
       ]
      ],
      [
       [
        {
         "t": "10¢ minimum; store keeps 40%"
        }
       ]
      ],
      [
       [
        {
         "t": "City or county"
        }
       ]
      ],
      [
       [
        {
         "t": "No"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "New York localities"
        }
       ]
      ],
      [
       [
        {
         "t": "Paper bags where a city or county opts in"
        }
       ]
      ],
      [
       [
        {
         "t": "5¢"
        }
       ]
      ],
      [
       [
        {
         "t": "40% locality, 60% state"
        }
       ]
      ],
      [
       [
        {
         "t": "No: prepared-food bags exempt"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Virginia localities"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic bags under 4 mil at grocery, convenience and drug stores"
        }
       ]
      ],
      [
       [
        {
         "t": "5¢; store keeps 1¢"
        }
       ]
      ],
      [
       [
        {
         "t": "The locality"
        }
       ]
      ],
      [
       [
        {
         "t": "No"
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
   "text": "Price floors the seller keeps"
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
         "t": "Bags charged"
        }
       ]
      ],
      [
       [
        {
         "t": "Minimum"
        }
       ]
      ],
      [
       [
        {
         "t": "Takeout"
        }
       ]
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
         "t": "Bags with handles of any material, plastic over 30 µm ("
        },
        {
         "t": "BEK 851/2026",
         "href": "https://www.retsinformation.dk/eli/lta/2026/851/pdf"
        },
        {
         "t": ")"
        }
       ]
      ],
      [
       [
        {
         "t": "DKK 4"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes: a paper takeaway bag must be priced on its own"
        }
       ]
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
         "t": "Plastic bags with handles up to 70 µm"
        }
       ]
      ],
      [
       [
        {
         "t": "10p"
        }
       ]
      ],
      [
       [
        {
         "t": "Charged unless the bag holds only unwrapped food"
        }
       ]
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
         "t": "Plastic, paper and plant-based bags"
        }
       ]
      ],
      [
       [
        {
         "t": "10p"
        }
       ]
      ],
      [
       [
        {
         "t": "Same exemption as England"
        }
       ]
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
         "t": "Plastic, paper and plant-based bags"
        }
       ]
      ],
      [
       [
        {
         "t": "5p"
        }
       ]
      ],
      [
       [
        {
         "t": "Same exemption as England"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "British Columbia, Edmonton"
        }
       ]
      ],
      [
       [
        {
         "t": "Paper bags; new reusable bags"
        }
       ]
      ],
      [
       [
        {
         "t": "CAD 0.25 paper; CAD 2 reusable"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes; drive-through paper bags exempt in BC"
        }
       ]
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
         "t": "Reusable bags"
        }
       ]
      ],
      [
       [
        {
         "t": "CAD 1"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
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
         "t": "Paper bags of 882 cu in or more; film reusables"
        }
       ]
      ],
      [
       [
        {
         "t": "8¢ paper; 12¢ film, plus a 4¢ state penalty on film of 4 mil or more to 2027"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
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
         "t": "Recycled paper bags in covered stores"
        }
       ]
      ],
      [
       [
        {
         "t": "10¢"
        }
       ]
      ],
      [
       [
        {
         "t": "No"
        }
       ]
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
         "t": "Paper bags over 30 lb basis weight"
        }
       ]
      ],
      [
       [
        {
         "t": "10¢"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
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
         "t": "Every compliant checkout bag"
        }
       ]
      ],
      [
       [
        {
         "t": "25¢"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Honolulu"
        }
       ]
      ],
      [
       [
        {
         "t": "Paper, compostable and reusable bags"
        }
       ]
      ],
      [
       [
        {
         "t": "15¢"
        }
       ]
      ],
      [
       [
        {
         "t": "Unclear"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Oregon, Maine"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycled paper (and Oregon's 4 mil film until 2027)"
        }
       ]
      ],
      [
       [
        {
         "t": "5¢"
        }
       ]
      ],
      [
       [
        {
         "t": "No: restaurants exempt"
        }
       ]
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
         "t": "Plastic bags with handles"
        }
       ]
      ],
      [
       [
        {
         "t": "¥1"
        }
       ]
      ],
      [
       [
        {
         "t": "Partly"
        }
       ]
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
         "t": "Bags at supermarkets with turnover over S$100m"
        }
       ]
      ],
      [
       [
        {
         "t": "S$0.05"
        }
       ]
      ],
      [
       [
        {
         "t": "No"
        }
       ]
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
         "t": "Certified compostable bags"
        }
       ]
      ],
      [
       [
        {
         "t": "0.82 UI plus VAT"
        }
       ]
      ],
      [
       [
        {
         "t": "Yes"
        }
       ]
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
         "t": "Compostable checkout bags"
        }
       ]
      ],
      [
       [
        {
         "t": "BSD 0.25 to 1.00"
        }
       ]
      ],
      [
       [
        {
         "t": "Partly"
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
     "t": "Many more markets require a charge without fixing it: no free bags of any material in Portugal, Luxembourg and Iceland; no free plastic bags in the Netherlands (guide price €0.25), Spain (guide €0.05 to €0.15), Italy, Czechia, Slovakia, Slovenia, Lithuania, Estonia, Latvia, Ukraine, Moldova, Taiwan, South Korea's restaurants, Sri Lanka and Mozambique."
    }
   ]
  },
  {
   "k": "h",
   "level": 3,
   "text": "Taxes on makers and importers"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "These fall on whoever places the bag on the market: the supplier, unless the brand imports."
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
         "t": "Denmark"
        }
       ]
      ],
      [
       [
        {
         "t": "Packaging excise on bags of 5 L or more ("
        },
        {
         "t": "Act 361/2025",
         "href": "https://www.retsinformation.dk/eli/lta/2025/361/pdf"
        },
        {
         "t": ")"
        }
       ]
      ],
      [
       [
        {
         "t": "DKK 73.46/kg plastic; DKK 33.39/kg paper"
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
         "t": ", paid by the trader"
        }
       ]
      ],
      [
       [
        {
         "t": "€4.80/kg lightweight; €1.50/kg for 50 µm or more"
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
         "t": "Germany"
        }
       ]
      ],
      [
       [
        {
         "t": "Single-use plastics fund levy",
         "href": "https://www.gesetze-im-internet.de/ewkfondsv/__2.html"
        }
       ]
      ],
      [
       [
        {
         "t": "€3.801/kg lightweight carrier bags; €0.876/kg takeaway bags and wrappers"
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
         "t": "Estonia"
        }
       ]
      ],
      [
       [
        {
         "t": "Packaging excise",
         "href": "https://emta.ee/ariklient/maksud-ja-tasumine/aktsiisid/pakend"
        },
        {
         "t": ", unless recovery targets are met"
        }
       ]
      ],
      [
       [
        {
         "t": "€2.50/kg plastic; €1.20/kg paper"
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
         "t": "Hungary"
        }
       ]
      ],
      [
       [
        {
         "t": "Product fee",
         "href": "https://net.jogtar.hu/jogszabaly?docid=A1100085.TV"
        }
       ]
      ],
      [
       [
        {
         "t": "HUF 1,900/kg less the EPR fee"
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
         "t": "Spain"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic packaging tax",
         "href": "https://sede.agenciatributaria.gob.es/Sede/impuestos-especiales-medioambientales/impuesto-especial-sobre-envases-plastico-reutilizables/base-imponible-tipo-impositivo-cuota-tributaria.html"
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
         "t": "Italy"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic tax",
         "href": "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:2019-12-27;160"
        },
        {
         "t": "; compostable bags excluded"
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
         "t": "Starts Jan 1, 2027"
        }
       ]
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
         "t": "Plastic Packaging Tax",
         "href": "https://www.gov.uk/guidance/check-if-you-need-to-register-for-plastic-packaging-tax"
        },
        {
         "t": ", on bags under 30% recycled"
        }
       ]
      ],
      [
       [
        {
         "t": "£228.82/tonne"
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
         "t": "South Africa"
        }
       ]
      ],
      [
       [
        {
         "t": "Plastic bag levy",
         "href": "https://www.sars.gov.za/legal-lprim-ce-sch1p3a-schedule-no-1-part-3a"
        }
       ]
      ],
      [
       [
        {
         "t": "ZAR 0.32 a bag"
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
         "t": "Namibia"
        }
       ]
      ],
      [
       [
        {
         "t": "Environmental levy",
         "href": "https://www.lac.org.na/laws/2019/6967.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "NAD 0.50 a bag"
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
         "t": "Botswana"
        }
       ]
      ],
      [
       [
        {
         "t": "Bag levy",
         "href": "https://leap.unep.org/sites/default/files/legislation/BWA/control-of-goods-prices-and-other-charges-plastic-carrier-bags-and-flat-bags-levy-regulations-2021-s-i-no-51-of-2021.pdf"
        }
       ]
      ],
      [
       [
        {
         "t": "BWP 0.15 a bag"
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
         "t": "Vietnam"
        }
       ]
      ],
      [
       [
        {
         "t": "Environmental protection tax"
        }
       ]
      ],
      [
       [
        {
         "t": "VND 50,000/kg"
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
         "t": "Algeria"
        }
       ]
      ],
      [
       [
        {
         "t": "Bag tax, shown on every invoice"
        }
       ]
      ],
      [
       [
        {
         "t": "DZD 200/kg (rate from a secondary source)"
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
         "t": "Ghana"
        }
       ]
      ],
      [
       [
        {
         "t": "Environmental excise on plastic products"
        }
       ]
      ],
      [
       [
        {
         "t": "10% of value; may have been cut"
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
   "level": 2,
   "text": "Producer (EPR) fees on bag materials"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Every scheme that prices bags charges film more per kilogram than paper: between 1.6 and 7 times as much. Canada and Japan price carryout bags on their own fee lines. Per bag, these fees stay small next to till charges, because a paper sack is heavier than a film bag."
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
         "t": "Film bags"
        }
       ]
      ],
      [
       [
        {
         "t": "Kraft paper bags"
        }
       ]
      ],
      [
       [
        {
         "t": "Compostable bags"
        }
       ]
      ],
      [
       [
        {
         "t": "Film ÷ paper"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Colorado, CAA 2027 ("
        },
        {
         "t": "schedule",
         "href": "https://circularactionalliance.org/wp-content/uploads/2026/11/CO-2027DuesSchedule_1126.pdf"
        },
        {
         "t": ")"
        }
       ]
      ],
      [
       [
        {
         "t": "$0.62/lb"
        }
       ]
      ],
      [
       [
        {
         "t": "$0.09/lb"
        }
       ]
      ],
      [
       [
        {
         "t": "$0.27/lb"
        }
       ]
      ],
      [
       [
        {
         "t": "6.9"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Oregon, CAA 2027 ("
        },
        {
         "t": "schedule",
         "href": "https://static1.squarespace.com/static/64260ed078c36925b1cf3385/t/6af2364b347c165b292ce9cb/1794258507506/OR-2027FeeSchedule_1126.pdf"
        },
        {
         "t": ")"
        }
       ]
      ],
      [
       [
        {
         "t": "$0.12/lb, after a reserve drawdown"
        }
       ]
      ],
      [
       [
        {
         "t": "$0.02/lb"
        }
       ]
      ],
      [
       [
        {
         "t": "$0.56/lb"
        }
       ]
      ],
      [
       [
        {
         "t": "6.0"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Belarus, EPR operator"
        }
       ]
      ],
      [
       [
        {
         "t": "BYN 360/t"
        }
       ]
      ],
      [
       [
        {
         "t": "BYN 90/t"
        }
       ]
      ],
      [
       [
        {
         "t": "BYN 90/t"
        }
       ]
      ],
      [
       [
        {
         "t": "4.0"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Quebec, ÉEQ 2027 ("
        },
        {
         "t": "rates",
         "href": "https://www.eeq.ca/entreprises-tout-sur-votre-role/grilles-de-taux-utiles-pour-votre-declaration"
        },
        {
         "t": ")"
        }
       ]
      ],
      [
       [
        {
         "t": "CAD 1,882/t"
        }
       ]
      ],
      [
       [
        {
         "t": "CAD 611/t"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "3.1"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Nova Scotia, Circular Materials 2027 ("
        },
        {
         "t": "rates",
         "href": "https://knowledge.werecycle.ca/@api/deki/files/5494/2026-Circular-Materials-National-Provincial-Material-FeeRates_v2.xlsx"
        },
        {
         "t": ")"
        }
       ]
      ],
      [
       [
        {
         "t": "CAD 2.17/kg"
        }
       ]
      ],
      [
       [
        {
         "t": "CAD 0.75/kg"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "2.9"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "New Brunswick, Circular Materials 2027"
        }
       ]
      ],
      [
       [
        {
         "t": "CAD 1.95/kg"
        }
       ]
      ],
      [
       [
        {
         "t": "CAD 0.68/kg"
        }
       ]
      ],
      [
       [
        {
         "t": "CAD 1.95/kg"
        }
       ]
      ],
      [
       [
        {
         "t": "2.9"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Japan, JCPRA FY2027 ("
        },
        {
         "t": "unit prices",
         "href": "https://www.jcpra.or.jp/Portals/0/tokuji/tanka/r09/r09itakutanka.pdf"
        },
        {
         "t": ")"
        }
       ]
      ],
      [
       [
        {
         "t": "¥74/kg"
        }
       ]
      ],
      [
       [
        {
         "t": "¥27/kg"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "2.7"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Manitoba, Recycle Manitoba 2027"
        }
       ]
      ],
      [
       [
        {
         "t": "CAD 0.79/kg"
        }
       ]
      ],
      [
       [
        {
         "t": "CAD 0.31/kg"
        }
       ]
      ],
      [
       [
        {
         "t": "CAD 0.51/kg"
        }
       ]
      ],
      [
       [
        {
         "t": "2.6"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "UK, PackUK 2026/27 base fee"
        }
       ]
      ],
      [
       [
        {
         "t": "£505/t"
        }
       ]
      ],
      [
       [
        {
         "t": "£215/t"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "2.3"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "British Columbia, Recycle BC 2027"
        }
       ]
      ],
      [
       [
        {
         "t": "CAD 1.69/kg"
        }
       ]
      ],
      [
       [
        {
         "t": "CAD 0.79/kg"
        }
       ]
      ],
      [
       [
        {
         "t": "CAD 1.02/kg"
        }
       ]
      ],
      [
       [
        {
         "t": "2.1"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Saskatchewan, SK Recycles 2027"
        }
       ]
      ],
      [
       [
        {
         "t": "CAD 1.13/kg"
        }
       ]
      ],
      [
       [
        {
         "t": "CAD 0.55/kg"
        }
       ]
      ],
      [
       [
        {
         "t": "CAD 0.74/kg"
        }
       ]
      ],
      [
       [
        {
         "t": "2.1"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Alberta, Circular Materials 2027"
        }
       ]
      ],
      [
       [
        {
         "t": "CAD 1.76/kg"
        }
       ]
      ],
      [
       [
        {
         "t": "CAD 1.09/kg"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "1.6"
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
     "t": "In Japan the retailer that hands out the bag pays, as the user of \"specified packaging\". In the US, who pays depends on the state:"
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
       "t": "Oregon",
       "b": 1
      },
      {
       "t": " treats a takeout bag as food serviceware, so the bag supplier pays."
      }
     ]
    ],
    [
     [
      {
       "t": "Washington, Minnesota and Maine",
       "b": 1
      },
      {
       "t": " put unbranded packaging on the franchisor when its franchisees sell in the state."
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
       "t": " puts it on the maker of the product carried, but exempts an individual restaurant at a physical location."
      }
     ]
    ]
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Other schemes price bags inside a general film line: Spain's Ecoembes has a \"Bolsas UNE\" line at €0.53/kg for 2027, against €1.27/kg for other flexible film. Russia's eco-fee on polyethylene packaging, bags included, is RUB 4,774/t for 2026. The Netherlands, Sweden and Poland add single-use-plastics litter fees on lightweight bags."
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
     "t": "A law sets what's covered. How a producer actually complies is the other half: join a producer responsibility organization (PRO), pay a state body or fund, or run its own plan. A carryout bag is packaging, so the route is usually the packaging scheme, and in the EU often a second one for the single-use plastics clean-up costs of lightweight plastic bags. A bag charge or tax paid to the state is not a route; those are in the charges section. \"Competing PROs\" means producers choose among several approved organizations; \"One PRO\" means one organization for packaging; \"State body or fund\" means a public body collects the fee. Where a market has more than six schemes, the largest are named and the official list is linked. Places whose bag rules are only bans or charges have no producer route and are left out. Rows marked \"not yet confirmed\" come from secondary sources because the official list couldn't be reached; check them before you rely on them."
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
         "t": "ARA (Altstoff Recycling Austria); Interzero Circular Solutions Europe; Reclay Systems; ERP Austria (European Recycling Platform)"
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
         "t": "Fost Plus (household packaging, incl. carrier bags handed out at the…); Valipac (industrial / non-household packaging)"
        }
       ]
      ],
      [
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
         "t": "VANA A/S; Emballageretur; Emballage Indberetning ApS; ERP Denmark ApS; RLG RENE GmbH; Shenzhen Jixin Technology Co., Ltd"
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
         "t": "Suomen Pakkaustuottajat Oy (Finnish Packaging Producers Ltd…; Sumi Oy; 3 in all"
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
         "t": "Der Gruene Punkt - Duales System Deutschland (household packaging, incl. carrier bags handed out at the…); Interzero Recycling Alliance / Lizenzero (household packaging, incl. carrier bags handed out at the…); Landbell (household packaging, incl. carrier bags handed out at the…); Reclay Systems (household packaging, incl. carrier bags handed out at the…); Einwegkunststofffonds (Umweltbundesamt) (lightweight plastic carrier bags: litter clean-up costs); 10 in all"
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
         "t": "Ελληνική Εταιρεία Αξιοποίησης Ανακύκλωσης Α.Ε. (Ε.Ε.Α.Α Α.Ε.) / HERRCo; ΑΝΤΑΠΟΔΟΤΙΚΗ ΑΝΑΚΥΚΛΩΣΗ Α.Ε."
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
         "t": "CONAI (packaging environmental contribution (CAC) incl. carrier…); Corepla (plastic packaging consortium under CONAI)"
        }
       ]
      ],
      [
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
         "t": "Verpact (formerly Afvalfonds Verpakkingen) (household packaging, incl. carrier bags handed out at the…); Verpact (SUP litter contribution) (lightweight plastic carrier bags: litter clean-up costs)"
        }
       ]
      ],
      [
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
         "t": "register: BDO register (Ministry of Climate and Environment); product fee paid to the…"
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
         "t": "register: AFM (Environment Fund Administration) publishes the list of obligated… · "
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
         "t": "SLOPAK d.o.o.; INTERZERO d.o.o.; SUROVINA d.o.o.; DINOS d.o.o.; RECIKEL d.o.o.; EMBAKOM d.o.o."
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
         "t": "NPA (Naringslivets Producentansvar i Sverige AB) (household packaging, incl. carrier bags handed out at the…); TMResponsibility AB (TMR) (household packaging, incl. carrier bags handed out at the…); Naturvardsverket (thin plastic carrier bags: annual littering fee)"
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
         "t": "Ekopak d.o.o. (packaging incl. carrier bags (operator, FBiH, Sarajevo)); Eko život d.o.o. (packaging incl. carrier bags (operator, FBiH, Tuzla)); Federation of BiH Environmental Fund (packaging fee from obligors outside an operator's system…)"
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
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/bih204263.pdf"
        }
       ]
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
         "t": "PackUK (scheme administrator) (household packaging disposal fees incl. carrier bags); Environment Agency, SEPA, NRW, NIEA (regulators) (producer registration and data reporting, one per nation)"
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
         "t": "A.P. \"Moldcontrol\" (packaging incl. carrier bags (ADA, AM22120101) plus WEEE…); Fundația \"ECO SAVE\" (packaging incl. carrier bags (ADA, AM-0005/2026) plus…); A.O. \"Smart Green Group\" (packaging incl. carrier bags (ADA, AM22112504 / AM250207028)); A.O. \"REGREEN MOLDOVA\" (packaging incl. carrier bags (ADA, AM250314001) plus other…); A.O. \"PRO REP UP\" (packaging incl. carrier bags (ADA, AM250416001) plus WEEE…); A.O. \"Reciclare\" (packaging incl. carrier bags (ADA, AM22121206))"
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
         "t": "register: Expert body (stručen organ) registers producers (Packaging Law art. 17)…"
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
         "t": "PackUK (scheme administrator) (household packaging disposal fees incl. carrier bags); Environment Agency, SEPA, NRW, NIEA (regulators) (producer registration and data reporting, one per nation)"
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
         "t": "Grønt Punkt Norge (household packaging incl. plastic carrier bags (NOK 6/kg…); Norsirk (packaging); Infinitum (beverage packaging deposit; not bags)"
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
         "t": "Federal budget eco-fee (ekologicheskiy sbor), administered by…"
        }
       ]
      ],
      [
       [
        {
         "t": "register: Register of legal entities and sole traders that recycle waste from used…"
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
         "t": "PackUK (scheme administrator) (household packaging disposal fees incl. carrier bags); Environment Agency, SEPA, NRW, NIEA (regulators) (producer registration and data reporting, one per nation)"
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
         "t": "Ambalaj Bilgi Sistemi (Packaging Information System), Ministry of… (registration and reporting of packaging incl. bags); Geri Kazanım Katılım Payı (GEKAP), paid to the tax office (recovery contribution on plastic and paper bags)"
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
         "t": "PackUK (scheme administrator) (household packaging disposal fees incl. carrier bags); Environment Agency, SEPA, NRW, NIEA (regulators) (producer registration and data reporting, one per nation)"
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
         "t": "PackUK (scheme administrator) (household packaging disposal fees incl. carrier bags); Environment Agency, SEPA, NRW, NIEA (regulators) (producer registration and data reporting, one per nation)"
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
         "t": "T.M.I.R. (TMIR Manufacturers Recycling Corporation in Israel)"
        }
       ]
      ],
      [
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
         "t": "Egypt"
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
         "t": "Waste Management Regulatory Authority (WMRA)"
        }
       ]
      ],
      [
       [
        {
         "t": "register: WMRA single-use plastic facility registration system…"
        }
       ]
      ],
      [
       [
        {
         "t": "wmra.gov.eg",
         "href": "https://wmra.gov.eg/ar/single-use-plastic/"
        }
       ]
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
         "t": "Packaging Producer Responsibility Organisation (PAKPRO); Kenya Extended Producer Responsibility Organization (KEPRO); 4 in all"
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
         "t": "register: Register with NESREA and with a Producer Responsibility Organisation (regs.…"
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
         "t": "Tunisia"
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
         "t": "not yet confirmed from an official source"
        }
       ]
      ],
      [
       [
        {
         "t": "faolex.fao.org",
         "href": "https://faolex.fao.org/docs/pdf/tun195579.pdf"
        }
       ]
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
         "t": "register: Department of Environment: obligated entities apply with a work plan…"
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
         "t": "register: CPCB centralized EPR portal (PIBO registration)"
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
         "t": "Japan Containers and Packaging Recycling Association (JCPRA)"
        }
       ]
      ],
      [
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
         "t": "Zhasyl Damu JSC (ROP operator)"
        }
       ]
      ],
      [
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
         "t": "Mongolia"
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
         "t": "not yet confirmed from an official source"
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
         "t": "Nepal"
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
         "t": "leap.unep.org",
         "href": "https://leap.unep.org/en/countries/np/national-legislation/plastic-bags-regulation-and-control-directives-2082-2025-2026"
        }
       ]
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
         "t": "register: DENR/EMB: obliged enterprises register their EPR programs with the National…"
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
         "t": "Korea Packaging Recycling Cooperative (KPRC)"
        }
       ]
      ],
      [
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
         "t": "Vietnam Environment Protection Fund"
        }
       ]
      ],
      [
       [
        {
         "t": "register: National EPR Information System"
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
         "t": "ReSimple; GIRO; ProREP"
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
         "t": "register: Collective management systems must register with the Ministry of Environment…"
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
     "t": "What must happen to bags once used: whether stores or producers must take them back, how compostable bags must be certified and where they may go, the recycling targets that reach bag materials, bans on landfilling or burning packaging, and whether plastic waste may be exported. EU members apply the EU's packaging targets and its shipment rules (first table); their rows show what they add."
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
         "t": "Bag collection or take-back"
        }
       ]
      ],
      [
       [
        {
         "t": "Compostable bags"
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
         "t": "Members may require lightweight bags to be compostable (PPWR art. 9(2)(a), conditions in Annex III)"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: 65% of all packaging by Dec 31, 2025; 70% by Dec 31, 2030 (all packaging, incl. plastic…; Recycling: 50% of plastic packaging by Dec 31, 2025; 55% by Dec 31, 2030 (plastic packaging, incl.…; Recycling: 75% of paper and board packaging by Dec 31, 2025; 85% by Dec 31, 2030 (paper and board…"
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
         "t": "Bag collection or take-back"
        }
       ]
      ],
      [
       [
        {
         "t": "Compostable bags"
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
         "t": "Must be certified: SB 1046 (from Jan 1, 2025) lets pre-checkout bags be compostable only if they comply…"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: 65% of single-use plastic packaging and plastic food service ware recycled (single-use…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "href": "https://calrecycle.ca.gov/plastics/bagrequirements/"
        }
       ]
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
         "t": "Stores that provide plastic bags under the exemptions in 7 Del. C. 6099A(e)(3) must run an at-store…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "href": "https://delcode.delaware.gov/title7/c060/sc09/index.html"
        }
       ]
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Treated as plastic: Ordinance 14-29 (eff. Jul 1, 2015) defined a compostable plastic bag; Ordinance 17-37…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "href": "https://www.honolulu.gov/env/ref/plastic-bag-ban/"
        }
       ]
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
         "t": "A retail establishment that offers single-use plastic bags must provide a receptacle for used plastic…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "href": "https://legislature.maine.gov/statutes/38/title38sec1611.html"
        }
       ]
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
         "t": "Must be certified: Boston: compostable bags with handles must be certified to ASTM D6400 and say…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "boston.gov",
         "href": "https://boston.gov/departments/environment/understanding-plastic-bag-ordinance"
        }
       ]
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Treated as plastic: P.L.2020 c.117 has no compostable exemption: a single-use plastic carryout bag is any…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "t": "New York"
        }
       ]
      ],
      [
       [
        {
         "t": "Stores covered by ECL 27-2703 (Title 27, Plastic Bag Reduction, Reuse and Recycling) must run an at-store…"
        }
       ]
      ],
      [
       [
        {
         "t": "Treated as plastic: The plastic carryout bag ban (ECL 27-2801 et seq., from Mar 1, 2020) covers any plastic…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "dec.ny.gov",
         "href": "https://dec.ny.gov/environmental-protection/recycling-composting/bag-waste-reduction-law"
        }
       ]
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
         "t": "Recycling: 25% statewide recycling rate for plastic packaging and plastic food serviceware (goal)…; Recycling: 50% by 2040 and 70% by 2050 (goal) (plastic packaging and plastic food serviceware…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "t": "Pennsylvania"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Treated as plastic: Philadelphia's FAQ lists bags made from PLA by blown film extrusion as banned, with no…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "phila.gov",
         "href": "https://www.phila.gov/programs/plastic-bag-ban/frequently-asked-questions/"
        }
       ]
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Treated as plastic: 23-19.18-2 defines the single-use plastic checkout bag as made from 'compostable or…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "href": "https://webserver.rilegislature.gov/Statutes/TITLE23/23-19.18/23-19.18-2.htm"
        }
       ]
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
         "t": "Must be certified: RCW 70A.530.020(4): film bags that are compostable must meet the requirements for…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "t": "app.leg.wa.gov",
         "href": "https://app.leg.wa.gov/RCW/default.aspx?cite=70A.530&full=true"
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
         "t": "Bag collection or take-back"
        }
       ]
      ],
      [
       [
        {
         "t": "Compostable bags"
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
         "t": "Recycling: paper products 80% (2027-2029), 90% (2030-2032), 95% (2033) (paper packaging and paper…; Recycling: flexible plastics 25% (2027-2029), 40% (2030-2032), 47.5% (2033) (flexible plastics…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "t": "Treated as plastic: Single-Use and Plastic Waste Prevention Regulation bans plastic shopping bags including…"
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
         "t": "Mexico City: producers, distributors and users of plastic bags must take part in the Secretariat's…"
        }
       ]
      ],
      [
       [
        {
         "t": "Must be certified: Mexico City allows only compostable plastic bags (from 2020), defined in the law as 90%…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "t": "paot.org.mx",
         "href": "https://paot.org.mx/centro/leyes/df/pdf/2026/LEY%20DE%20RESIDUOS%20SOLIDOS%20DE%20LA%20CIUDAD%20DE%20MEXICO%2024_12_2025.pdf"
        }
       ]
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Treated as plastic: Plastic Retail Bag Regulations define a plastic retail bag as including biodegradable or…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "assembly.nl.ca",
         "href": "https://www.assembly.nl.ca/Legislation/sr/regulations/rc200001.htm"
        }
       ]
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Treated as plastic: Plastic Bags Reduction Act defines a plastic bag as including biodegradable or…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "nslegislature.ca",
         "href": "https://nslegislature.ca/sites/default/files/legc/statutes/plastic%20bags%20reduction.pdf"
        }
       ]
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
         "t": "Must be certified: Blue Box Regulation: 'certified compostable product and packaging' (certified to a…"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: 80% (paper packaging and paper products (paper bags)); Recycling: 85% (paper packaging and paper products (paper bags)); Recycling: 10% (2026), 15% (2028), 25% (2032) (flexible plastic (plastic film bags))"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "t": "Prince Edward Island"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Treated as plastic: Plastic Bag Reduction Act defines a plastic bag as including biodegradable or…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "href": "https://www.princeedwardisland.ca/sites/default/files/legislation/p-09-2-plastic_bag_reduction_act.pdf"
        }
       ]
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
         "t": "Recovery: flexible plastics 50% (up to 85%) (flexible plastic packaging (plastic film bags)); Recovery: fibre packaging other than cardboard 80% (+5% after five years, up to 85%) (paper and…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "t": "Bag collection or take-back"
        }
       ]
      ],
      [
       [
        {
         "t": "Compostable bags"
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
         "t": "—"
        }
       ]
      ],
      [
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
         "t": "No bag-specific duty. Distributors, including retailers, must take back packaging waste at the point of sale…"
        }
       ]
      ],
      [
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Treated as plastic: The ban on thin (<50 um) plastic carrier bags covers 'biodegradable' bags too and…"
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
         "t": "—"
        }
       ]
      ],
      [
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
         "t": "Accepted with food waste: Waste Act § 31(4): local authorities may allow waste with the same biodegradation and…"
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
         "t": "Landfill: Waste Act § 35(1): waste may not be landfilled if untreated or if…"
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
         "t": "riigiteataja.ee",
         "href": "https://www.riigiteataja.ee/akt/107012026023"
        }
       ]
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
         "t": "No bag-specific take-back duty. Businesses open to the public must provide separate bins for household…"
        }
       ]
      ],
      [
       [
        {
         "t": "Accepted with food waste: Single-use bags other than till bags (<50 um) are allowed only if home-compostable and…"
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
         "t": "Accepted with food waste: BioAbfV Anhang 1 admits collection bags certified to EN 13432 or EN 14995 into biowaste…"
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
         "t": "Accepted with food waste: Act CLXXXV of 2012 s. 60/A(2): waste with biowaste-like compostability meeting European…"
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
         "t": "No bag-specific duty. Self-complying major producers must accept packaging waste of a type or brand they…"
        }
       ]
      ],
      [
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
         "t": "Must be certified: Lightweight (<50 um) bags may be sold only if biodegradable and compostable to UNI EN…"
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
         "t": "No bag-specific duty. Packaging 'responsables' must ensure take-back or collection of used packaging from…"
        }
       ]
      ],
      [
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Must be certified: Plastic carrier bags under 50 um are banned unless very lightweight or EN 13432…"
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
         "t": "—"
        }
       ]
      ],
      [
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
         "t": "Landfill: Landfill Ban Decree (BSSA): waste that can be recycled or…"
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
         "t": "Accepted with food waste: Packaging recoverable by composting that meets national or European standards may be…"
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Accepted with food waste: OUG 92/2021 art. 33(2): the environmental agency decides in the permit whether waste…"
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
         "t": "Landfill: Law 249/2015 art. 16(14) (2015 text): mixing separately collected…"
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
         "t": "No bag-specific duty. Distributors must take back packaging that business end users return free (art. 27); a…"
        }
       ]
      ],
      [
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
         "t": "Accepted with food waste: Lightweight bags are allowed only if compostable to EN 13432 or home-compost standards…"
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
         "t": "Bag collection or take-back"
        }
       ]
      ],
      [
       [
        {
         "t": "Compostable bags"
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
         "t": "Treated as plastic: Law 28/2022 bans plastic carrier bags (any bag made of plastic, under 70 µm per side and…"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: 22.5% of plastic packaging waste (plastic-to-plastic only) (plastic packaging (incl.…; Recycling: 60% of paper and cardboard packaging waste (paper and board packaging (incl. paper bags)); Recycling: 55-80% of all packaging waste by weight (all packaging)"
        }
       ]
      ],
      [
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
         "t": "Belarus"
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
         "t": "Must be certified: Producer payment for plastic sacks and bags is the reduced BYN 90 per tonne (against BYN…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "t": "Treated as plastic: The Single Use Carrier Bags Charges (England) Order 2015 (Schedule 2) excludes…"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: 57% of plastic packaging in 2026, rising to 65% in 2030 (plastic packaging (incl.…; Recycling: 77% of paper, board or fibre-based composite packaging in 2026, rising to 85% in 2030…"
        }
       ]
      ],
      [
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
         "t": "Georgia"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Must be certified: Biodegradable and compostable bags may be supplied only if they meet the Georgian…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "t": "matsne.gov.ge",
         "href": "https://matsne.gov.ge/ka/document/view/4325640"
        }
       ]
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
         "t": "—"
        }
       ]
      ],
      [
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
         "t": "Montenegro"
        }
       ]
      ],
      [
       [
        {
         "t": "The organised packaging take-back system must organise take-back, collection and treatment of packaging…"
        }
       ]
      ],
      [
       [
        {
         "t": "Accepted with food waste: Waste Management Law art. 51(3): biowaste may be collected together with bags or…"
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
         "t": "Must be certified: Art. 10 of the Packaging Law bans plastic carrier bags; biodegradable bags (except very…"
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
         "t": "Treated as plastic: The Single Use Carrier Bags Charges (England) Order 2015 (Schedule 2) excludes…"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: 57% of plastic packaging in 2026, rising to 65% in 2030 (plastic packaging (incl.…; Recycling: 77% of paper, board or fibre-based composite packaging in 2026, rising to 85% in 2030…"
        }
       ]
      ],
      [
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: 52% of plastic packaging (excluding EPS), 47% from 2025 (plastic packaging (incl.…; Recycling: 90% of brown paper packaging (80% from 2025); 60% of packaging cardboard (paper and…"
        }
       ]
      ],
      [
       [
        {
         "t": "Landfill and incineration: § 7-9(c): packaging waste sorted for recycling must not be…"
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
         "t": "Treated as plastic: The Single Use Carrier Bags Charges (England) Order 2015 (Schedule 2) excludes…"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: 57% of plastic packaging in 2026, rising to 65% in 2030 (plastic packaging (incl.…; Recycling: 77% of paper, board or fibre-based composite packaging in 2026, rising to 85% in 2030…"
        }
       ]
      ],
      [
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
         "t": "Must be certified: The annual environmental fee on plastic carrier bags exempts compostable bags certified…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "t": "Türkiye"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Must be certified: Single-Use Plastics Regulation art. 2(2)(a) leaves biodegradable plastic products…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Must be certified: Law 1489-IX: biodegradable bags are outside the ban on thin and oxo-degradable bags…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "t": "zakon.rada.gov.ua",
         "href": "https://zakon.rada.gov.ua/laws/show/1489-20"
        }
       ]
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
         "t": "Treated as plastic: The Single Use Carrier Bags Charges (England) Order 2015 (Schedule 2) excludes…"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: 57% of plastic packaging in 2026, rising to 65% in 2030 (plastic packaging (incl.…; Recycling: 77% of paper, board or fibre-based composite packaging in 2026, rising to 85% in 2030…"
        }
       ]
      ],
      [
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
         "t": "Treated as plastic: The Single Use Carrier Bags Charges (England) Order 2015 (Schedule 2) excludes…"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: 57% of plastic packaging in 2026, rising to 65% in 2030 (plastic packaging (incl.…; Recycling: 77% of paper, board or fibre-based composite packaging in 2026, rising to 85% in 2030…"
        }
       ]
      ],
      [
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
         "t": "Bag collection or take-back"
        }
       ]
      ],
      [
       [
        {
         "t": "Compostable bags"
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
         "t": "Carrier bags count as packaging under the Packaging Law 2011, so producers and importers of packaged goods…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "t": "fs.knesset.gov.il",
         "href": "https://fs.knesset.gov.il/19/law/19_ls1_302518.pdf"
        }
       ]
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
         "t": "Producers and importers of goods in service packaging sold in shops and restaurants must join the national… (not yet confirmed from an official source)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Treated as plastic: Resolution 380/2022 bans single-use plastic shopping bags, biodegradable plastic…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "href": "https://leap.unep.org/en/countries/ae/national-legislation/ministerial-resolution-no-380-2022-regarding-regulating-use"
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
         "t": "Bag collection or take-back"
        }
       ]
      ],
      [
       [
        {
         "t": "Compostable bags"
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
         "t": "Landfill and incineration: Art. 9 prohibits open burning of plastics and burying them, from the…"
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
         "t": "Côte d'Ivoire"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Must be certified: Ordinary bags are banned; makers of permitted degradable bags must label them…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "href": "https://faolex.fao.org/docs/pdf/ivc140609.pdf"
        }
       ]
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
         "t": "plastic product producers must ensure their products are collected at end of service for reuse or recycling…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "t": "No rule found"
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
         "t": "Each manufacturer, importer or user of plastic packaging materials must keep an EPR plan, approved by NEMA…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "t": "Must be certified: GN 197 of 2020: only biodegradable or compostable bags that meet a Third Schedule…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "href": "https://environment.govmu.org/Documents/Legislations/B.%20Regulations/21.%20GN%20197%20of%202020%20-%20Environment%20Protection%20%28Banning%20of%20Plastic%20Bags%29%20Regulations%202020.pdf"
        }
       ]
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
         "t": "Rwanda"
        }
       ]
      ],
      [
       [
        {
         "t": "every manufacturer, wholesaler and retailer of plastic carry bags or single-use plastic items must put in…"
        }
       ]
      ],
      [
       [
        {
         "t": "Must be certified: Art. 4: home compostable plastic items (and woven polypropylene) may be made, imported…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Treated as plastic: Loi 2020-04 bans checkout plastic bags whether biodegradable, oxo-biodegradable or…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Must be certified: Environment Protection (Restriction on importation) Regulations 2017: biodegradable bags…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "href": "https://faolex.fao.org/docs/pdf/sey177684.pdf"
        }
       ]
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
         "t": "producers of listed paper and plastic packaging must set up collection, reuse, recycling, recovery and…"
        }
       ]
      ],
      [
       [
        {
         "t": "Must be certified: Biodegradable and compostable packaging counts only if approved compostable raw…"
        }
       ]
      ],
      [
       [
        {
         "t": "Collection: Flexible polyolefin film (types 2, 4, 5) collection 47% in year 1, 49%, 51%, 53%, 55%…; Collection: Paper sacks collection 10% in year 1 rising by 5 points a year to 30% in year 5…; Collection: Compostable packaging collection and recycling 15%, 25%, 50%, 65%, 80% in years 1 to 5…"
        }
       ]
      ],
      [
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
         "t": "Tunisia"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Must be certified: Decree 2020-32: a biodegradable bag must meet biodegradation requirements whose tests…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "href": "https://faolex.fao.org/docs/pdf/tun195579.pdf"
        }
       ]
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
         "t": "makers and importers of plastic bags must run a buy-back mechanism and take them back and recycle them…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "t": "Bag collection or take-back"
        }
       ]
      ],
      [
       [
        {
         "t": "Compostable bags"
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
         "t": "China"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Must be certified: Hainan allows only biodegradable bags that carry a logo and electronic traceability…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "t": "Must be certified: Compostable plastic carry bags and commodities are exempt from the bag ban only if they…"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: Minimum recycling as a share of the producer's EPR target: Category II (flexible…"
        }
       ]
      ],
      [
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
         "t": "Municipalities draw up sorted-collection plans for container and packaging waste every three years…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycling: Annual recycling obligation quantity per designated business, calculated from municipal…"
        }
       ]
      ],
      [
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
         "t": "Kazakhstan"
        }
       ]
      ],
      [
       [
        {
         "t": "Producers and importers of plastic bags (HS 3923), paper sacks and bags (HS 4819) and textile packing bags…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "t": "No rule found"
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
         "t": "Nepal"
        }
       ]
      ],
      [
       [
        {
         "t": "Bag manufacturers and importers must collect and manage plastic waste equal to at least 10% of the bags they…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "href": "https://faolex.fao.org/docs/pdf/nep248674.pdf"
        }
       ]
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
         "t": "Shops selling single-use bags should refund the price when customers return used bags or discount for own…"
        }
       ]
      ],
      [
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
         "t": "Recycling: Mandatory recycling rate 15% for HDPE, LDPE and PP packaging, or pay the contribution…; Recycling: Mandatory recycling rate 20% for paper or carton packaging, or pay the contribution…"
        }
       ]
      ],
      [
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
         "t": "Bag collection or take-back"
        }
       ]
      ],
      [
       [
        {
         "t": "Compostable bags"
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
         "t": "Bahamas"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Must be certified: Environmental Protection (Control of Plastic Pollution) Act 2019: a compostable…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Must be certified: Pollution from Plastics Regulations 2020 as amended 2021: biodegradable T-shirt bags are…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "t": "Brazil"
        }
       ]
      ],
      [
       [
        {
         "t": "commerce must advise consumers to return clean plastic packaging and run or publish a voluntary delivery…"
        }
       ]
      ],
      [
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
         "t": "Recycling: Collection and valorization of household packaging, by year of the targets: plastic 3%…; Recycling: Collection and valorization of non-household packaging: plastic 13% in year 1, 25% in…"
        }
       ]
      ],
      [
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
         "t": "bcn.cl",
         "href": "https://www.bcn.cl/leychile/navegar?idNorma=1121380"
        }
       ]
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
         "t": "Must be certified: Ley 9786 art. 4 exempts reusable bags certified low-impact by an organisation accredited…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "t": "producers of plastic bags and bottles must join a specific extended producer responsibility programme to…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Must be certified: Ley Organica 2020: oxo-, photo-, thermo- and hydro-degradable bags are banned…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Treated as plastic: The Order bans single-use plastic bags (PE or PP, up to 610 x 610 mm, up to 0.06 mm…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "t": "nepa.gov.jm",
         "href": "https://www.nepa.gov.jm/sites/default/files/2019-11/Proc_2_Plastic_Packaging.pdf"
        }
       ]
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
         "t": "Must be certified: Ley 5414/2015 requires shops to replace single-use polyethylene bags with certified…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "href": "https://faolex.fao.org/docs/pdf/par159671.pdf"
        }
       ]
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
         "t": "Points of sale and delivery must have a system for receiving used plastic bags from consumers (Ley 19.655…"
        }
       ]
      ],
      [
       [
        {
         "t": "Must be certified: Ley 19.655 arts. 4-5: only compostable or biodegradable plastic bags may be made…"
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
         "t": "Restricted: sorted waste may be exported for recycling if destination and process are documented…"
        }
       ]
      ],
      [
       [
        {
         "t": "impo.com.uy",
         "href": "https://www.impo.com.uy/bases/leyes/19655-2018"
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
         "t": "Bag collection or take-back"
        }
       ]
      ],
      [
       [
        {
         "t": "Compostable bags"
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
         "t": "Australian Capital Territory"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Must be certified: The Plastic Reduction Act 2021 was repealed by the Circular Economy Act 2023. The…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "href": "https://legislation.act.gov.au/DownloadFile/sl/2023-27/current/PDF/2023-27.PDF"
        }
       ]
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
         "t": "Treated as plastic: The Plastic Reduction and Circular Economy Act 2021 defines plastic as material made…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "href": "https://legislation.nsw.gov.au/view/html/inforce/current/act-2021-031"
        }
       ]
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
         "t": "Treated as plastic: 'Plastic' includes bio-based material whether or not designed to degrade (reg 3(1) of…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "t": "Northern Territory"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Must be certified: Act s 51 bans polyethylene carry bags with handles under 35 microns but s 51(2)(a)…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.nt.gov.au",
         "href": "https://legislation.nt.gov.au/en/Legislation/ENVIRONMENT-PROTECTION-BEVERAGE-CONTAINERS-AND-PLASTIC-BAGS-ACT-2011"
        }
       ]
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
         "t": "Treated as plastic: Waste Reduction and Recycling Act 2011 s 99B bans carry bags under 35 microns made of…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "href": "https://www.legislation.qld.gov.au/view/whole/xml/inforce/current/act-2011-031"
        }
       ]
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Treated as plastic: The 2018 regulation bans thin plastic shopping bags including starch-based biodegradable…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Must be certified: A compostable bag escapes the ban only if certified to AS 4736-2006 (industrial) or AS…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Must be certified: The Plastic Shopping Bags Ban Act 2013 s 3 excludes a 'biodegradable bag' assessed to AS…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "legislation.tas.gov.au",
         "href": "https://www.legislation.tas.gov.au/view/whole/html/inforce/current/act-2013-014"
        }
       ]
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
         "t": "Treated as plastic: EPA Victoria: the bag ban covers degradable, biodegradable and compostable plastic bags…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
         "href": "https://www.epa.vic.gov.au/plastic-bags"
        }
       ]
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
         "t": "Treated as plastic: WA bans any carry bag wholly or partly of plastic, including biodegradable and…"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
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
   "k": "figure",
   "figure": "bag-timeline",
   "caption": "Bag rules by year and region, 2026 to 2030 · from the law texts cited in this doc"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Bold marks the three steps that change most for a restaurant chain. The UAE's any-material ban already applies; Oregon and Oman follow in 2027."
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
     "t": "Recycled kraft paper is the only bag material that is legal for takeout in nearly every market checked. Its exposure is price, not legality: recycled-content floors and a growing list of mandatory charges. The UAE, Dubai and Quezon City are the exceptions, where single-use paper bags are banned too."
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
         "t": "Where it's restricted"
        }
       ]
      ],
      [
       [
        {
         "t": "What it pays"
        }
       ]
      ],
      [
       [
        {
         "t": "Exposure"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Thin HDPE film"
        }
       ]
      ],
      [
       [
        {
         "t": "Banned in most of Africa, the Gulf, Australia, Canada, 11 US states and half the EU; charged nearly everywhere else"
        }
       ]
      ],
      [
       [
        {
         "t": "State levies of €0.07 to €0.22 a bag in Europe and PEN 0.50 in Peru; Germany's fund levy €3.80/kg; Latvia €4.80/kg"
        }
       ]
      ],
      [
       [
        {
         "t": "Highest: no market checked is loosening rules on it"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Thick LDPE film (2 to 4 mil)"
        }
       ]
      ],
      [
       [
        {
         "t": "Banned at any thickness in California, New York, New Jersey, Oregon (2027), three Australian states and Canada; Washington needs 4 mil and 40% recycled from 2028"
        }
       ]
      ],
      [
       [
        {
         "t": "The highest producer fees per kg (6 to 7 times paper in Oregon and Colorado); UK plastic tax unless 30% recycled; EU 35% recycled content from 2030"
        }
       ]
      ],
      [
       [
        {
         "t": "High in North America and Oceania; medium in Europe, where thick bags are only charged"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Kraft paper"
        }
       ]
      ],
      [
       [
        {
         "t": "Recycled-content floors: 40% in Washington, Oregon, Rhode Island, DC and British Columbia; 50% in California from 2028. Banned as single-use in the UAE and Dubai"
        }
       ]
      ],
      [
       [
        {
         "t": "The lowest producer fees; Denmark's excise DKK 33.39/kg; charged at DKK 4 in Denmark and 5p to 25p in the UK nations"
        }
       ]
      ],
      [
       [
        {
         "t": "Low, except in the Gulf; the EU reviews paper substitution by Feb 12, 2032"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Non-woven PP"
        }
       ]
      ],
      [
       [
        {
         "t": "Banned in Kenya without approval and in Maharashtra and Mauritius; India requires 60 g/m², three Australian states 90 g/m² with sewn seams"
        }
       ]
      ],
      [
       [
        {
         "t": "Priced as reusable, not packaging, in most schemes; Quebec charges CAD 3,391/t for synthetic reusable bags"
        }
       ]
      ],
      [
       [
        {
         "t": "Low to medium: check the weight and seam rules"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Compostable film"
        }
       ]
      ],
      [
       [
        {
         "t": "Required in Italy, Spain, Uruguay, Mexico City and Brasília; banned as plastic in NSW, Victoria, Western Australia, New Zealand, British Columbia, the UAE and Honolulu"
        }
       ]
      ],
      [
       [
        {
         "t": "Exempt from Greece's levy and Italy's plastic tax; half-rate excise in Ecuador; pays more than paper in every EPR scheme that prices it"
        }
       ]
      ],
      [
       [
        {
         "t": "Medium: right in Southern Europe and Latin America, wrong in Oceania and Canada"
        }
       ]
      ]
     ]
    },
    {
     "header": false,
     "cells": [
      [
       [
        {
         "t": "Oxo-degradable film"
        }
       ]
      ],
      [
       [
        {
         "t": "Banned in the EU, Ecuador, Tunisia, Albania, Georgia, Ukraine, New Zealand and Türkiye (from Jul 1, 2028)"
        }
       ]
      ],
      [
       [
        {
         "t": "—"
        }
       ]
      ],
      [
       [
        {
         "t": "Avoid everywhere except Saudi Arabia, which requires it"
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
     "t": "A brand can run one recycled kraft paper bag in most of the world. It needs a reusable or no-bag answer in the Gulf, a compostable bag in Southern Europe and parts of Latin America, and a till charge in a growing list of markets. The decisions, most urgent first:"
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
       "t": "Give the UAE and Oman their own answer now.",
       "b": 1
      },
      {
       "t": " The UAE has banned single-use bags of any material, paper included, since Jan 1, 2026, and Dubai names restaurants and delivery. Oman's phase-out reaches restaurants on Jul 1, 2027."
      }
     ]
    ],
    [
     [
      {
       "t": "Make recycled kraft paper the default, specced to the highest floor.",
       "b": 1
      },
      {
       "t": " That means 50% recycled content (California from 2028), with the recycled share printed on the bag as Washington, California and British Columbia require."
      }
     ]
    ],
    [
     [
      {
       "t": "Take film out of North America and Australia.",
       "b": 1
      },
      {
       "t": " Oregon ends film bags for restaurants on Jan 1, 2027. Canada, Western Australia, South Australia and the ACT ban plastic carry bags at any thickness. Washington's 4 mil, 40%-recycled rule from 2028 isn't worth keeping film for."
      }
     ]
    ],
    [
     [
      {
       "t": "Wire state levies into tills, delivery apps and franchise agreements.",
       "b": 1
      },
      {
       "t": " Ireland, Northern Ireland, Greece, Poland, Portugal, Peru, Colombia and Ecuador make the outlet collect and remit a per-bag levy; Ecuador names franchisees as collectors. Türkiye adds a fixed TRY 1.00 till price plus TRY 1.07 GEKAP. Denmark needs a separate DKK 4 price even on a paper takeaway bag."
      }
     ]
    ],
    [
     [
      {
       "t": "Use compostable bags only where the law asks for them.",
       "b": 1
      },
      {
       "t": " That covers Italy, Spain, Uruguay, Mexico City and Brasília. Don't roll them out in NSW, Victoria, Western Australia, New Zealand, British Columbia or the UAE, where they're banned as plastic. Saudi Arabia alone requires oxo-degradable bags."
      }
     ]
    ],
    [
     [
      {
       "t": "Keep India on 120 µm or certified compostable bags, and on paper in Maharashtra and Tamil Nadu.",
       "b": 1
      },
      {
       "t": " In China, use degradable bags for takeout in every city tier; the last tier phased in at the end of 2025."
      }
     ]
    ],
    [
     [
      {
       "t": "Plan Europe's reuse duties for takeaway.",
       "b": 1
      },
      {
       "t": " Outlets must accept customers' own containers from Feb 12, 2027 and offer a reusable option from Feb 12, 2028. From Jan 1, 2030, single-use plastic bags go for food eaten on site."
      }
     ]
    ],
    [
     [
      {
       "t": "Check who the producer is in each EPR market.",
       "b": 1
      },
      {
       "t": " Oregon makes the bag supplier pay; Washington, Minnesota and Maine put it on the franchisor. Japan and the Canadian schemes charge the business that hands the bag out."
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
       "t": "Regulation (EU) 2025/40 (PPWR)",
       "href": "http://publications.europa.eu/resource/celex/32025R0040"
      }
     ]
    ],
    [
     [
      {
       "t": "FAOLEX",
       "href": "https://www.fao.org/faolex/en/"
      },
      {
       "t": ", for the national texts of most African, Asian, Pacific and Latin American bag laws"
      }
     ]
    ],
    [
     [
      {
       "t": "UK charging orders: "
      },
      {
       "t": "England",
       "href": "https://www.legislation.gov.uk/uksi/2015/776/schedule/2"
      },
      {
       "t": ", "
      },
      {
       "t": "Scotland",
       "href": "https://www.legislation.gov.uk/ssi/2014/161/data.xml"
      },
      {
       "t": ", "
      },
      {
       "t": "Wales",
       "href": "https://www.legislation.gov.uk/wsi/2010/2880/regulation/6"
      },
      {
       "t": ", "
      },
      {
       "t": "Northern Ireland",
       "href": "https://www.legislation.gov.uk/nisr/2022/33/made"
      }
     ]
    ],
    [
     [
      {
       "t": "US state codes, linked per state above, and "
      },
      {
       "t": "CalRecycle",
       "href": "https://calrecycle.ca.gov/plastics/bagrequirements/"
      },
      {
       "t": " and "
      },
      {
       "t": "Washington Ecology",
       "href": "https://ecology.wa.gov/bag-ban"
      },
      {
       "t": " guidance"
      }
     ]
    ],
    [
     [
      {
       "t": "Fee schedules: "
      },
      {
       "t": "Circular Action Alliance (Oregon, Colorado)",
       "href": "https://static1.squarespace.com/static/64260ed078c36925b1cf3385/t/6af2364b347c165b292ce9cb/1794258507506/OR-2027FeeSchedule_1126.pdf"
      },
      {
       "t": ", "
      },
      {
       "t": "Circular Materials (Canada)",
       "href": "https://knowledge.werecycle.ca/@api/deki/files/5494/2026-Circular-Materials-National-Provincial-Material-FeeRates_v2.xlsx"
      },
      {
       "t": ", "
      },
      {
       "t": "ÉEQ (Quebec)",
       "href": "https://www.eeq.ca/entreprises-tout-sur-votre-role/grilles-de-taux-utiles-pour-votre-declaration"
      },
      {
       "t": ", "
      },
      {
       "t": "JCPRA (Japan)",
       "href": "https://www.jcpra.or.jp/Portals/0/tokuji/tanka/r09/r09itakutanka.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Tax authorities: "
      },
      {
       "t": "Revenue (Ireland)",
       "href": "https://www.irishstatutebook.ie/eli/2023/si/698/made/en/html"
      },
      {
       "t": ", "
      },
      {
       "t": "SUNAT (Peru)",
       "href": "https://orientacion.sunat.gob.pe/7282-03-monto"
      },
      {
       "t": ", "
      },
      {
       "t": "DIAN (Colombia)",
       "href": "https://normograma.dian.gov.co/dian/compilacion/docs/oficio_dian_6073_2026.htm"
      },
      {
       "t": ", "
      },
      {
       "t": "SARS (South Africa)",
       "href": "https://www.sars.gov.za/legal-lprim-ce-sch1p3a-schedule-no-1-part-3a"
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
       "t": "calrecycle.ca.gov",
       "href": "https://calrecycle.ca.gov/plastics/bagrequirements/"
      },
      {
       "t": " · "
      },
      {
       "t": "sfenvironment.org",
       "href": "https://www.sfenvironment.org/zero-waste-restaurants-and-cafes"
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
       "t": "content.leg.colorado.gov",
       "href": "https://content.leg.colorado.gov/sites/default/files/documents/2021A/bills/2021a_1162_enr.pdf"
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
       "t": "delcode.delaware.gov",
       "href": "https://delcode.delaware.gov/title7/c060/sc09/index.html"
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
       "href": "https://code.dccouncil.gov/us/dc/council/code/sections/8-102.03"
      },
      {
       "t": " · "
      },
      {
       "t": "code.dccouncil.gov",
       "href": "https://code.dccouncil.gov/us/dc/council/code/sections/8-102.02"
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
       "t": "honolulu.gov",
       "href": "https://www.honolulu.gov/env/ref/plastic-bag-ban/"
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
       "href": "https://legislature.maine.gov/statutes/38/title38sec1611.html"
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
       "t": "montgomerycountymd.gov",
       "href": "https://montgomerycountymd.gov/bag/retailers.html"
      },
      {
       "t": " · "
      },
      {
       "t": "codes.baltimorecity.gov",
       "href": "https://codes.baltimorecity.gov/us/md/cities/baltimore/code/28/32-3"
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
       "t": "boston.gov",
       "href": "https://boston.gov/departments/environment/understanding-plastic-bag-ordinance"
      },
      {
       "t": " · "
      },
      {
       "t": "malegislature.gov",
       "href": "https://malegislature.gov/PressRoom/Detail?pressReleaseId=364"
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
       "href": "https://www.legislature.mi.gov/documents/mcl/archive/2026/September/mcl-Act-389-of-2016.pdf"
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
       "href": "https://www.revisor.mn.gov/statutes/cite/471.9998"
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
       "t": "billstatus.ls.state.ms.us",
       "href": "https://billstatus.ls.state.ms.us/2018/pdf/history/SB/SB2570.xml"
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
       "href": "https://revisor.mo.gov/main/OneSection.aspx?section=260.283"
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
       "t": "santafenm.gov",
       "href": "https://www.santafenm.gov/reusable_bag_ordinance"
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
       "t": "dec.ny.gov",
       "href": "https://dec.ny.gov/environmental-protection/recycling-composting/bag-waste-reduction-law"
      },
      {
       "t": " · "
      },
      {
       "t": "tax.ny.gov",
       "href": "https://www.tax.ny.gov/pdf/publications/sales/pub718b.pdf"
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
       "href": "https://ncleg.gov/EnactedLegislation/Statutes/HTML/BySection/Chapter_160A/GS_160A-205.7.html"
      },
      {
       "t": " · "
      },
      {
       "t": "ncleg.gov",
       "href": "https://ncleg.gov/Sessions/2025/Bills/Senate/PDF/S166v0.pdf"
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
       "href": "https://www.ndlegis.gov/cencode/t23-1c08.pdf"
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
       "t": "Oklahoma",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "oklegislature.gov",
       "href": "http://www.oklegislature.gov/BillInfo.aspx?Bill=SB1001&Session=1900"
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
       "href": "https://olis.oregonlegislature.gov/liz/2025R1/Measures/Overview/SB551"
      },
      {
       "t": " · "
      },
      {
       "t": "apps.oregonlegislature.gov",
       "href": "https://apps.oregonlegislature.gov/liz/2025R1/Downloads/MeasureDocument/SB551/Enrolled"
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
       "t": "Pennsylvania",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "phila.gov",
       "href": "https://www.phila.gov/programs/plastic-bag-ban/frequently-asked-questions/"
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
       "href": "https://webserver.rilegislature.gov/Statutes/TITLE23/23-19.18/23-19.18-3.htm"
      },
      {
       "t": " · "
      },
      {
       "t": "webserver.rilegislature.gov",
       "href": "https://webserver.rilegislature.gov/Statutes/TITLE23/23-19.18/23-19.18-2.htm"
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
       "t": "sdlegislature.gov",
       "href": "https://sdlegislature.gov/api/Statutes/34A-6-92.html?all=true"
      }
     ]
    ],
    [
     [
      {
       "t": "Tennessee",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "wapp.capitol.tn.gov",
       "href": "https://wapp.capitol.tn.gov/apps/BillInfo/Default.aspx?BillNumber=HB1021&GA=111"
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
       "href": "https://statutes.capitol.texas.gov/Docs/HS/htm/HS.361.htm#361.0961"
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
       "href": "https://legislature.vermont.gov/statutes/section/10/159/06692"
      },
      {
       "t": " · "
      },
      {
       "t": "legislature.vermont.gov",
       "href": "https://legislature.vermont.gov/statutes/section/10/159/06693"
      },
      {
       "t": " · "
      },
      {
       "t": "legislature.vermont.gov",
       "href": "https://legislature.vermont.gov/statutes/section/10/159/06691"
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
       "t": "tax.virginia.gov",
       "href": "https://www.tax.virginia.gov/disposable-plastic-bag-tax"
      },
      {
       "t": " · "
      },
      {
       "t": "tax.virginia.gov",
       "href": "https://www.tax.virginia.gov/sites/default/files/inline-files/2026-legislative-summary.pdf"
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
       "href": "https://app.leg.wa.gov/RCW/default.aspx?cite=70A.530&full=true"
      },
      {
       "t": " · "
      },
      {
       "t": "ecology.wa.gov",
       "href": "https://ecology.wa.gov/bag-ban"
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
       "href": "https://docs.legis.wisconsin.gov/document/statutes/66.0419"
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
       "t": "edmonton.ca",
       "href": "https://www.edmonton.ca/programs_services/garbage_waste/single-use-items-business-resources"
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
       "t": "www2.gov.bc.ca",
       "href": "https://www2.gov.bc.ca/gov/content/environment/waste-management/zero-waste/plastics/business"
      },
      {
       "t": " · "
      },
      {
       "t": "www2.gov.bc.ca",
       "href": "https://www2.gov.bc.ca/assets/gov/environment/waste-management/recycling/recycle/shopping_bags_regulation_factsheet.pdf"
      },
      {
       "t": " · "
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
       "t": "gazette.gc.ca",
       "href": "https://gazette.gc.ca/rp-pr/p1/2025/2025-12-20/html/reg1-eng.html"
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
       "href": "https://dof.gob.mx/nota_detalle.php?codigo=5778439&fecha=19/01/2026"
      },
      {
       "t": " · "
      },
      {
       "t": "paot.org.mx",
       "href": "https://paot.org.mx/centro/leyes/df/pdf/2026/LEY%20DE%20RESIDUOS%20SOLIDOS%20DE%20LA%20CIUDAD%20DE%20MEXICO%2024_12_2025.pdf"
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
       "t": "knowledge.werecycle.ca",
       "href": "https://knowledge.werecycle.ca/@api/deki/files/5494/2026-Circular-Materials-National-Provincial-Material-FeeRates_v2.xlsx"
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
       "t": "assembly.nl.ca",
       "href": "https://www.assembly.nl.ca/Legislation/sr/regulations/rc200001.htm"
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
       "t": "nslegislature.ca",
       "href": "https://nslegislature.ca/sites/default/files/legc/statutes/plastic%20bags%20reduction.pdf"
      },
      {
       "t": " · "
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
       "t": "Prince Edward Island",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "princeedwardisland.ca",
       "href": "https://www.princeedwardisland.ca/sites/default/files/legislation/p-09-2-plastic_bag_reduction_act.pdf"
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
       "t": "montreal.ca",
       "href": "https://montreal.ca/articles/sacs-de-plastique-ce-que-vous-devez-savoir-sur-la-reglementation-20575"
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
      },
      {
       "t": " · "
      },
      {
       "t": "regina.ca",
       "href": "https://www.regina.ca/home-property/recycling-garbage/recycling/plastic/"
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
       "t": "ris.bka.gv.at",
       "href": "https://www.ris.bka.gv.at/NormDokument.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20002086&Paragraf=13j"
      },
      {
       "t": " · "
      },
      {
       "t": "ris.bka.gv.at",
       "href": "https://www.ris.bka.gv.at/NormDokument.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20002086&Paragraf=13k"
      },
      {
       "t": " · "
      },
      {
       "t": "ris.bka.gv.at",
       "href": "https://www.ris.bka.gv.at/NormDokument.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20002086&Paragraf=13m"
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
       "t": "fao.org",
       "href": "https://www.fao.org/faolex/results/details/en/c/LEX-FAOC222442/"
      },
      {
       "t": " · "
      },
      {
       "t": "wallex.wallonie.be",
       "href": "https://wallex.wallonie.be/eli/arrete/2017/07/06/2017204145/2017/08/21"
      },
      {
       "t": " · "
      },
      {
       "t": "ejustice.just.fgov.be",
       "href": "http://www.ejustice.just.fgov.be/eli/arrete/2012/02/17/2012035464/justel"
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
       "href": "https://narodne-novine.nn.hr/clanci/sluzbeni/2021_07_84_1554.html"
      },
      {
       "t": " · "
      },
      {
       "t": "narodne-novine.nn.hr",
       "href": "https://narodne-novine.nn.hr/clanci/sluzbeni/2024_11_137_2258.html"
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
       "href": "https://www.cylaw.org/KDP/data/2022_1_68.pdf"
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
       "href": "https://www.zakonyprolidi.cz/cs/2001-477"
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
       "href": "https://www.retsinformation.dk/eli/lta/2024/1093/pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "retsinformation.dk",
       "href": "https://www.retsinformation.dk/eli/lta/2026/851/pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "retsinformation.dk",
       "href": "https://www.retsinformation.dk/eli/lta/2025/361/pdf"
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
      },
      {
       "t": " · "
      },
      {
       "t": "emta.ee",
       "href": "https://emta.ee/ariklient/maksud-ja-tasumine/aktsiisid/pakend"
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
       "t": "publications.europa.eu",
       "href": "http://publications.europa.eu/resource/celex/32025R0040"
      },
      {
       "t": " · "
      },
      {
       "t": "eur-lex.europa.eu",
       "href": "https://eur-lex.europa.eu/eli/dir/2019/904/oj/eng"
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
       "t": "opendata.finlex.fi",
       "href": "https://opendata.finlex.fi/finlex/avoindata/v1/akn/fi/act/statute/2021/1029/fin@"
      },
      {
       "t": " · "
      },
      {
       "t": "rinkiin.fi",
       "href": "https://rinkiin.fi/app/uploads/2026/10/FI-2027-Hinnasto-SPT.pdf"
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
       "href": "https://www.legifrance.gouv.fr/eli/decret/2016/3/30/DEVP1521486D/jo/texte"
      },
      {
       "t": " · "
      },
      {
       "t": "ecologie.gouv.fr",
       "href": "https://www.ecologie.gouv.fr/politiques-publiques/fin-sacs-plastique"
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
       "href": "https://www.gesetze-im-internet.de/verpackdg/__12.html"
      },
      {
       "t": " · "
      },
      {
       "t": "gesetze-im-internet.de",
       "href": "https://www.gesetze-im-internet.de/ewkfondsv/__2.html"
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
       "t": "fao.org",
       "href": "https://www.fao.org/faolex/results/details/en/c/LEX-FAOC211896/"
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
       "href": "https://net.jogtar.hu/jogszabaly?docid=A1100085.TV"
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
       "href": "https://www.irishstatutebook.ie/eli/2023/si/698/made/en/html"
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
       "href": "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2006-04-03;152~art226bis"
      },
      {
       "t": " · "
      },
      {
       "t": "normattiva.it",
       "href": "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2006-04-03;152~art226ter"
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
       "href": "https://likumi.lv/ta/id/57207-iepakojuma-likums"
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
       "t": "Luxembourg",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "wdocs-pub.chd.lu",
       "href": "https://wdocs-pub.chd.lu/docs/exped/0130/026/260269.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "legilux.public.lu",
       "href": "https://legilux.public.lu/eli/etat/leg/loi/2017/03/21/a330/jo/fr"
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
       "href": "https://legislation.mt/eli/sl/117.40/20210120/eng/pdf"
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
       "t": "repository.officiele-overheidspublicaties.nl",
       "href": "https://repository.officiele-overheidspublicaties.nl/bwb/BWBR0037392/2024-01-01_0/xml/BWBR0037392_2024-01-01_0.xml"
      },
      {
       "t": " · "
      },
      {
       "t": "wetten.overheid.nl",
       "href": "https://wetten.overheid.nl/BWBR0052653"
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
       "href": "https://api.sejm.gov.pl/eli/acts/DU/2025/870/text.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "api.sejm.gov.pl",
       "href": "https://api.sejm.gov.pl/eli/acts/DU/2023/2686/text.html"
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
       "t": "apambiente.pt",
       "href": "https://apambiente.pt/sites/default/files/_Residuos/FluxosEspecificosResiduos/ERE/Sacos-Plastico-Leves/faq_sacos.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "info.portaldasfinancas.gov.pt",
       "href": "https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/legislacao/diplomas_legislativos/Documents/Lei_82D_2014.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "apambiente.pt",
       "href": "https://apambiente.pt/sites/default/files/_Residuos/FluxosEspecificosResiduos/ERE/Lei%2077_2019%20FAQv4.pdf"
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
       "t": "leap.unep.org",
       "href": "https://leap.unep.org/sites/default/files/legislation/SVN/2018-01-4120-2006-01-3703-npb10.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "uradni-list.si",
       "href": "https://www.uradni-list.si/glasilo-uradni-list-rs/vsebina/2021-01-1053"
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
       "href": "https://www.boe.es/buscar/act.php?id=BOE-A-2018-6651"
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
       "href": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-5809"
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
       "href": "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/forordning-20211002-om-nedskrapningsavgifter_sfs-2021-1002/"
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
       "href": "https://faolex.fao.org/docs/pdf/alb210156.pdf"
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
       "t": "England",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "legislation.gov.uk",
       "href": "https://www.legislation.gov.uk/uksi/2015/776/article/3"
      },
      {
       "t": " · "
      },
      {
       "t": "legislation.gov.uk",
       "href": "https://www.legislation.gov.uk/uksi/2015/776/schedule/2"
      },
      {
       "t": " · "
      },
      {
       "t": "legislation.gov.uk",
       "href": "https://www.legislation.gov.uk/uksi/2024/1332/regulation/38"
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
       "href": "https://matsne.gov.ge/ka/document/view/4325640"
      },
      {
       "t": " · "
      },
      {
       "t": "matsne.gov.ge",
       "href": "https://matsne.gov.ge/ka/document/view/4622676"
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
       "t": "stjornarradid.is",
       "href": "https://www.stjornarradid.is/efst-a-baugi/frettir/stok-frett/2019-05-07-Althingi-samthykkir-log-sem-banna-plastburdarpoka-"
      },
      {
       "t": " · "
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
       "t": "ampeid.org",
       "href": "https://ampeid.org/static/19b395a3aea9cde0d87500e6d92179b5/mol179370..pdf"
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
       "href": "https://www.sluzbenilist.me/propisi/389888/download"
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
       "href": "https://www.legislation.gov.uk/nisr/2022/33/made"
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
       "href": "https://www.legislation.gov.uk/ssi/2014/161/regulation/6"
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
       "t": "silgeneve.ch",
       "href": "https://silgeneve.ch/legis/data/rsg_l1_20.htm"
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
       "t": "webdosya.csb.gov.tr",
       "href": "https://webdosya.csb.gov.tr/v2/cygm/2025/12/TBL-33123gekap-20261-2-20251230105416.pdf"
      },
      {
       "t": " · "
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
       "t": "Ukraine",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "kmu.gov.ua",
       "href": "https://www.kmu.gov.ua/news/iz-10-grudnya-diyatime-pershij-etap-obmezhen-na-obig-plastikovih-paketiv-yaki-zmini-ochikuvati-ukrayincyam"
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
       "href": "https://www.gov.uk/guidance/check-if-you-need-to-register-for-plastic-packaging-tax"
      },
      {
       "t": " · "
      },
      {
       "t": "gov.uk",
       "href": "https://www.gov.uk/government/publications/confirmed-fees-2026-to-2027-extended-producer-responsibility-for-packaging/extended-producer-responsibility-for-packaging-confirmed-fees-2026-to-2027"
      },
      {
       "t": " · "
      },
      {
       "t": "legislation.gov.uk",
       "href": "https://www.legislation.gov.uk/uksi/2024/1332/regulation/38"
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
       "href": "https://www.legislation.gov.uk/wsi/2010/2880/regulation/6"
      },
      {
       "t": " · "
      },
      {
       "t": "legislation.gov.uk",
       "href": "https://www.legislation.gov.uk/wsi/2023/1149/article/2/made"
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
       "t": "gov.il",
       "href": "https://www.gov.il/BlobFolder/guide/plastic_bags_use/ar/waste_plastic_bag_law_2016.pdf"
      },
      {
       "t": " · "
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
    ],
    [
     [
      {
       "t": "Oman",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "qanoon.om",
       "href": "https://qanoon.om/p/2024/ea20240008/"
      }
     ]
    ],
    [
     [
      {
       "t": "Qatar",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "qna.org.qa",
       "href": "https://www.qna.org.qa/en/News-Area/News/2022-06/23/0037-ministry-of-municipality-announces-controls-for-single-use-plastic-bags"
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
      },
      {
       "t": " · "
      },
      {
       "t": "saso.gov.sa",
       "href": "https://saso.gov.sa/ar/eservices/Documents/Conformity-Certification-Program-Biodegradable-Plastic-Products.pdf"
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
       "t": "mediaoffice.ae",
       "href": "https://mediaoffice.ae/en/news/2023/december/31-12/hamdan-bin-mohammed-issues-resolution"
      },
      {
       "t": " · "
      },
      {
       "t": "mediaoffice.abudhabi",
       "href": "https://www.mediaoffice.abudhabi/en/environment/the-environment-agency-abu-dhabi-announces-ban-on-single-use-plastic-bags-from-june-2022/"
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
       "t": "joradp.dz",
       "href": "https://www.joradp.dz/FTP/jo-francais/2024/F2024084.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/alg45917.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Botswana",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "leap.unep.org",
       "href": "https://leap.unep.org/sites/default/files/legislation/Waste%20Management%20Regulations%202018.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "leap.unep.org",
       "href": "https://leap.unep.org/sites/default/files/legislation/BWA/control-of-goods-prices-and-other-charges-plastic-carrier-bags-and-flat-bags-levy-regulations-2021-s-i-no-51-of-2021.pdf"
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
       "t": "Côte d'Ivoire",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/ivc132141.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/ivc140609.pdf"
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
       "t": "globalfoodlaws.georgetown.edu",
       "href": "https://globalfoodlaws.georgetown.edu/wp-content/uploads/2026/03/Ghana_2014_Excise-Duty-Act-878_EN.pdf"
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
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/ken165294.pdf"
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
       "href": "https://environment.govmu.org/Documents/Legislations/B.%20Regulations/21.%20GN%20197%20of%202020%20-%20Environment%20Protection%20%28Banning%20of%20Plastic%20Bags%29%20Regulations%202020.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "environment.govmu.org",
       "href": "https://environment.govmu.org/Documents/Legislations/2025/Environment%20Protection%20%28Banning%20of%20Plastic%20Bags%29%20%28Amendment%29%20Regulations%202025.pdf"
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
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/mor178274.pdf"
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
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/moz148141.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Namibia",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "lac.org.na",
       "href": "https://www.lac.org.na/laws/2019/6967.pdf"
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
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/sey177684.pdf"
      },
      {
       "t": " · "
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
       "href": "https://www.gov.za/sites/default/files/gcis_document/202104/44421gon317.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "sars.gov.za",
       "href": "https://www.sars.gov.za/legal-lprim-ce-sch1p3a-schedule-no-1-part-3a/"
      },
      {
       "t": " · "
      },
      {
       "t": "circular-energy.org",
       "href": "https://circular-energy.org/epr-fees/"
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
       "href": "https://faolex.fao.org/docs/pdf/tan215725.pdf"
      }
     ]
    ],
    [
     [
      {
       "t": "Tunisia",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/tun195579.pdf"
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
       "t": "Bangladesh",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "bdlaws.minlaw.gov.bd",
       "href": "http://bdlaws.minlaw.gov.bd/act-print-791.html"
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
       "t": "data.opendevelopmentmekong.net",
       "href": "https://data.opendevelopmentmekong.net/dataset/ecf7d0e0-86b9-4982-af37-b206e6251e99/resource/ea9eeff5-78db-4ba9-b9c3-ad5135ba1d47/download/sub_decree_no_168__10.10.2017.pdf"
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
       "t": "ndrc.gov.cn",
       "href": "https://www.ndrc.gov.cn/xxgk/zcfb/fzggwl/200805/t20080528_960713.html"
      },
      {
       "t": " · "
      },
      {
       "t": "flk.npc.gov.cn",
       "href": "https://flk.npc.gov.cn/detail2.html?ff808081729c65d801729d455fad04be"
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
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/IND225108.pdf"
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
       "t": "mpcb.gov.in",
       "href": "https://www.mpcb.gov.in/sites/default/files/plastic-waste/rules/plasticwasteenglish119102020.pdf"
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
       "t": "jdih.kemenkoinfra.go.id",
       "href": "https://jdih.kemenkoinfra.go.id/dokumen/file/permen-lhk/p_75_2019_peta_jalan_sampah_menlhk.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "jdih.jakarta.go.id",
       "href": "https://jdih.jakarta.go.id/link/download-fulltext/3851"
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
       "href": "https://laws.e-gov.go.jp/law/418M60000740001"
      },
      {
       "t": " · "
      },
      {
       "t": "env.go.jp",
       "href": "https://www.env.go.jp/content/000389920.pdf"
      },
      {
       "t": " · "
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
       "t": "Malaysia",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "pgc.com.my",
       "href": "https://www.pgc.com.my/?p=2967"
      },
      {
       "t": " · "
      },
      {
       "t": "pardocs.sinarproject.org",
       "href": "https://pardocs.sinarproject.org/documents/2020-november-december-parliamentary-session/oral-questions-soalan-lisan/2020-11-30-parliamentary-replies/20201130-p14m3p2-soalan-lisan-21.pdf"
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
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/mon214991.pdf"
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
       "href": "https://quezoncity.gov.ph/qc-to-resume-ban-on-plastic-bags-single-use-plastics/"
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
       "href": "https://www.nea.gov.sg/our-services/waste-management/disposable-carrier-bag-charge"
      },
      {
       "t": " · "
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
       "href": "https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=287435&efYd=20260622"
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
       "t": "law.go.kr",
       "href": "https://www.law.go.kr/법령/자원의절약과재활용촉진에관한법률시행령"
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
       "href": "https://documents.gov.lk/view/extra-gazettes/2025/10/2456-41_E.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "documents.gov.lk",
       "href": "https://www.documents.gov.lk/view/extra-gazettes/2017/9/2034-33_E.pdf"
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
       "href": "https://gazette.nat.gov.tw/EG_FileManager/eguploadpub/eg032187/ch07/type3/gov60/num28/Eg.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "gazette.nat.gov.tw",
       "href": "https://gazette.nat.gov.tw/egFront/detail.do?metaid=168796&log=detailLog"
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
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/vie212268.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "static.luatvietnam.vn",
       "href": "https://static.luatvietnam.vn/tai-file-van-ban-hop-nhat-01-vbhn-vpqh-229974-d5/uploaded/VIETLAWFILE/2022/9/01_VBHN-VPQH_2021_210922112216.pdf.aspx"
      },
      {
       "t": " · "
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
       "t": "Argentina",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "boletinoficial.buenosaires.gob.ar",
       "href": "https://boletinoficial.buenosaires.gob.ar/normativaba/norma/398943"
      },
      {
       "t": " · "
      },
      {
       "t": "normas.gba.gob.ar",
       "href": "https://normas.gba.gob.ar/ar-b/ley/2008/13868/2999"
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
       "t": "Barbados",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/bar218853.pdf"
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
       "t": "legislacao.prefeitura.sp.gov.br",
       "href": "https://legislacao.prefeitura.sp.gov.br/leis/lei-15374-de-18-de-maio-de-2011"
      },
      {
       "t": " · "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/bra179221.pdf"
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
       "href": "https://www.bcn.cl/leychile/navegar?idNorma=1121380"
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
       "t": "cijuf.org.co",
       "href": "https://cijuf.org.co/sites/cijuf.org.co/files/normatividad/2025/Circular%20000005%20de%2016-12-2025.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "normograma.dian.gov.co",
       "href": "https://normograma.dian.gov.co/dian/compilacion/docs/oficio_dian_6073_2026.htm"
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
       "t": "expreso.ec",
       "href": "https://www.expreso.ec/uploads/files/2025/12/30/NAC-DGERCGC25-00000040.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "guayaquil.gob.ec",
       "href": "https://www.guayaquil.gob.ec/wp-content/uploads/2022/11/ley-organica-racionalizacion.pdf"
      },
      {
       "t": " · "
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
       "href": "https://www.nepa.gov.jm/sites/default/files/2019-11/Proc_2_Plastic_Packaging.pdf"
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
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/pan189936.pdf"
      },
      {
       "t": " · "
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
       "t": "Paraguay",
       "b": 1
      },
      {
       "t": ": "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/par159671.pdf"
      },
      {
       "t": " · "
      },
      {
       "t": "intn.gov.py",
       "href": "https://intn.gov.py/wp-content/uploads/2026/06/ONC-RE-012-Reglamento-Especifico-para-Certificacion-de-Bolsas-de-Polietileno-Rev.11.pdf"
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
       "href": "https://www.gob.pe/institucion/congreso-de-la-republica/normas-legales/1122664-30884"
      },
      {
       "t": " · "
      },
      {
       "t": "orientacion.sunat.gob.pe",
       "href": "https://orientacion.sunat.gob.pe/7282-03-monto"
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
       "href": "https://www.impo.com.uy/bases/decretos/3-2019"
      },
      {
       "t": " · "
      },
      {
       "t": "impo.com.uy",
       "href": "https://www.impo.com.uy/bases/leyes/19655-2018"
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
       "href": "https://legislation.act.gov.au/DownloadFile/sl/2023-27/current/PDF/2023-27.PDF"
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
       "t": "parliament.gov.fj",
       "href": "https://parliament.gov.fj/wp-content/uploads/2019/06/Bill-19%E2%80%94Environment-Management-Budget-Amendment.pdf"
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
       "href": "https://www.epa.nsw.gov.au/Your-environment/Plastics/About-the-bans"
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
       "href": "https://www.legislation.govt.nz/secondary-legislation/pco-drafted/2018/270/en/latest/"
      },
      {
       "t": " · "
      },
      {
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/nze208678.pdf"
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
       "t": "legislation.nt.gov.au",
       "href": "https://legislation.nt.gov.au/en/Legislation/ENVIRONMENT-PROTECTION-BEVERAGE-CONTAINERS-AND-PLASTIC-BAGS-ACT-2011"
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
       "href": "https://www.legislation.qld.gov.au/view/whole/xml/inforce/current/act-2011-031"
      },
      {
       "t": " · "
      },
      {
       "t": "legislation.qld.gov.au",
       "href": "https://www.legislation.qld.gov.au/view/whole/xml/inforce/current/sl-2023-0127"
      },
      {
       "t": " · "
      },
      {
       "t": "business.qld.gov.au",
       "href": "https://www.business.qld.gov.au/industries/manufacturing-retail/retail-wholesale/plastic-bag-ban"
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
       "href": "https://www.legislation.sa.gov.au/_legislation-documents/lz/c/r/single-use-and-other-plastic-products-waste-avoidance-regulations-2021/current/2021.19.un.rtf"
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
       "t": "legislation.tas.gov.au",
       "href": "https://www.legislation.tas.gov.au/view/whole/html/inforce/current/act-2013-014"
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
       "href": "https://www.epa.vic.gov.au/plastic-bags"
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
       "t": "faolex.fao.org",
       "href": "https://faolex.fao.org/docs/pdf/wa212677.pdf"
      }
     ]
    ]
   ]
  }
 ]
};
