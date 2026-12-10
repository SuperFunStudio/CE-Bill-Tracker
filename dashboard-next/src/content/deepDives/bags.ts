// The carryout bags deep dive, rerun on Dec 10, 2026 under docs/deep-dive-process.md: 200 jurisdictions checked,
// researched by region in the local language. Generated from the research doc's markdown export by
// scripts/deep_dive_doc_to_page.py; figures are drawn by components/deepDive/figures. The doc's list of errors in
// our data is left out: those were fixed on prod the same day (fix batch 2026-12-10-bags2).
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
     "t": "A rule governs carryout bags in 155 of the 200 jurisdictions we checked. Outside North America, banning plastic bags is the norm. Recycled kraft paper is the one material legal for takeout almost everywhere, and the Gulf is the exception."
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
       "t": "Bans are global, not Western.",
       "b": 1
      },
      {
       "t": " All 23 African markets checked have a bag rule, and Kenya, Rwanda, Tanzania, Ethiopia and Morocco ban plastic bags at any thickness. Most of the Gulf, the Pacific and three Australian states do too."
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
       "t": "Thick \"reusable\" film is on its way out.",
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
    ],
    [
     [
      {
       "t": "The verification of our errors is in the last section."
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
     "t": "Research went to the blind spots first and was done in the local language at the gazette, ministry and tax authority."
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
   "text": "Bans and restrictions by region"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Outside North America, a bag ban is the norm, not the exception. Most of Africa, the Gulf and the Pacific ban plastic carrier bags at any thickness. Europe and the rich Asian markets mostly charge for them instead. The US is split: 11 states ban bags, 21 stop their cities from doing so."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Each table lists the rule that hits a carryout bag today and any dated change. \"Takeout\" says whether it reaches restaurants, takeout and delivery. Charges and taxes are in the next section."
    }
   ]
  },
  {
   "k": "h",
   "level": 3,
   "text": "North America"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Canada bans plastic checkout bags nationally; the US leaves bags to states and cities, and 21 states stop their cities from acting. Restaurant takeout is the dividing line. Canadian provinces and most US states with a law cover it; California, New York, Colorado and Delaware leave it out."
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
     "t": "Canada and Mexico",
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
   "k": "h",
   "level": 3,
   "text": "European Union"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "EU law caps lightweight bags at 40 per person a year and leaves the method to each country. Half of the 27 ban thin plastic bags outright; the rest make customers pay for them. The next EU-wide step is Jan 1, 2030, when very lightweight bags go except for hygiene and loose food."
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
   "text": "Confidence and open items"
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "Every jurisdiction has a verdict, and the 50 findings that block publishing were each re-checked against the primary text. 33 were confirmed as found and 17 partly; none were rejected."
    }
   ]
  },
  {
   "k": "h",
   "level": 3,
   "text": "Not yet confirmed"
  },
  {
   "k": "list",
   "ordered": false,
   "items": [
    [
     [
      {
       "t": "Bolivia and Lebanon",
       "b": 1
      },
      {
       "t": " have no verdict: no bag rule could be confirmed either way."
      }
     ]
    ],
    [
     [
      {
       "t": "Rates from secondary sources:",
       "b": 1
      },
      {
       "t": " Chicago's 15¢ tax, Türkiye's TRY 1.00 till price, Algeria's DZD 200/kg, Egypt's EGP 37.50/kg EPR fee, Costa Rica's ban date, Ghana's excise rate."
      }
     ]
    ],
    [
     [
      {
       "t": "Blocked or scanned texts",
       "b": 1
      },
      {
       "t": " a person needs to download: Hanoi's no-free-bag date (2026 or 2027), Croatia's NN 137/2024 fee table, Portugal's Lei 77/2019, Brussels' Brudalex, the Circular Action Alliance's 2026 Oregon and Colorado schedules, Santa Fe's bag code and most Mexican state laws."
      }
     ]
    ],
    [
     [
      {
       "t": "Restaurant coverage",
       "b": 1
      },
      {
       "t": " is unstated in the law for France, Poland, Cyprus, Costa Rica, Panama, Paraguay, Brazil and most of the Gulf."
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
     "t": "Every row above links to the law, regulator or scheme document it came from; those are the sources. Figures were read from the primary text except where a row says \"secondary\"."
    }
   ]
  },
  {
   "k": "p",
   "runs": [
    {
     "t": "The documents most of the doc rests on:"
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
  }
 ]
};
