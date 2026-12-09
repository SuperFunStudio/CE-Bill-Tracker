// The cups deep dive (Dec 4, 2026), moved from its research doc onto the site so it can be shared
// and measured. Generated from the doc's structure: headings, paragraphs, lists, tables and two
// figures, drawn by components/deepDive/figures. Edit the text here; links to private research docs
// were dropped. Inline runs: t = text, b = bold, href = link.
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
    "t": "A single-use cup's material decides more of its exposure than its fees do. Foam is banned in most markets reviewed. PE-coated paper is the safe default almost everywhere except India. PLA-coated paper helps only where the law demands compostability, and it costs more in fees elsewhere."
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
      "t": "Per-cup charges outweigh material fees.",
      "b": 1
     },
     {
      "t": " Producer fees on the material come to about 1 to 1.8¢ a cup in Oregon. City cup taxes in Germany are €0.50 a cup, Poland charges PLN 0.20, and Bulgaria's minimum rises from BGN 0.20 to 0.25 on Jan 1, 2027."
     }
    ]
   ],
   [
    [
     {
      "t": "Foam (EPS) cups are on the way out.",
      "b": 1
     },
     {
      "t": " They have been banned in the EU since Jul 3, 2021, and the ban extends to extruded polystyrene (XPS) on Feb 12, 2029. Twelve US states and DC ban them, the latest being Virginia for all vendors on Jul 1, 2026. Where foam is still legal, it pays 2 to 10 times more per pound than other cup materials in Oregon and Colorado."
     }
    ]
   ],
   [
    [
     {
      "t": "PE-coated paper is legal almost everywhere, but India is the exception.",
      "b": 1
     },
     {
      "t": " India's national task force reads the 2022 \"cups\" ban as covering coated paper cups, and Tamil Nadu bans them by name."
     }
    ]
   ],
   [
    [
     {
      "t": "No fee schedule anywhere prices PLA-coated paper.",
      "b": 1
     },
     {
      "t": " Colorado's rate for compostable coated paper is higher than its rate for poly-coated cups, and Poland's cup charge covers PLA too. PLA pays off only in Italy, where dine-in packaging must be certified compostable, and in India, where a certified compostable cup is the only coated cup allowed."
     }
    ]
   ],
   [
    [
     {
      "t": "Plastic cups (PP, PET) face dine-in bans.",
      "b": 1
     },
     {
      "t": " The Netherlands has banned them for dine-in since 2024. Sweden has banned cups with more than 15% plastic since 2024. The EU bans single-use plastic packaging for dine-in from Jan 1, 2030, and India has banned plastic cups since 2022."
     }
    ]
   ],
   [
    [
     {
      "t": "The next wave lands in 2027.",
      "b": 1
     },
     {
      "t": " That year brings Bulgaria's higher cup charge, Italy's plastic tax (unless the 2027 budget bill moves it to Jul 1), CalRecycle's decision on California's producer plan, and the EU rule that takeaway outlets must accept customers' own containers (Feb 12, 2027)."
     }
    ]
   ]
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
    "t": "Most laws treat the cup, its lid and often its sleeve as one item. A cup that is mostly paper still counts as \"plastic\" once it has any plastic lining. That one rule puts the ordinary hot cup inside most single-use plastic laws."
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
        "t": "Cold cups, portion cups, lids"
       }
      ]
     ],
     [
      [
       {
        "t": "Plastic in every regime. Italy's CONAI has a PP cup band."
       }
      ]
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
        "t": "Banned in the EU, 12 US states, DC, India and others. It pays the highest per-kg rate where still sold."
       }
      ]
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
      "t": "Latvia:",
      "b": 1
     },
     {
      "t": " taxes \"single-use plastic-containing cups and their lids\" sold in catering and retail."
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
  "text": "Bans and restrictions"
 },
 {
  "k": "p",
  "runs": [
   {
    "t": "Bans hit cups by material, not by format. Foam is banned almost everywhere we checked. Plastic and plastic-lined cups are banned in India and, in parts of Europe, for dine-in use. Italy is the one market that pushes cups toward PLA."
   }
  ]
 },
 {
  "k": "h",
  "level": 3,
  "text": "Outside the US"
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
        "t": "Duty since Aug 8, 2026; fines of €2,500 to €25,000 only from Jan 1, 2030"
       }
      ]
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
        "t": "PPWR art. 25 and Annex V: no single-use plastic packaging for food and drink filled and eaten on site at hotels, restaurants and cafés"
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
        "t": " § 14: no single-use cups with more than 15% plastic; the regulator has granted no exemptions"
       }
      ]
     ],
     [
      [
       {
        "t": "Plastic cups, and paper cups whose plastic (PLA included) tops 15%; a thin PE lining usually stays under"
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
        "t": "G.O.(Ms) No. 84 of 2018 bans 14 single-use items regardless of thickness; "
       },
       {
        "t": "the Supreme Court upheld it on Oct 20, 2023",
        "href": "https://api.sci.gov.in/supremecourt/2019/25774/25774_2019_8_1501_47917_Judgement_20-Oct-2023.pdf"
       }
      ]
     ],
     [
      [
       {
        "t": "Plastic-coated paper cups, thermocol (foam) cups, plastic tumblers"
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
   }
  ]
 },
 {
  "k": "p",
  "runs": [
   {
    "t": "Our database also lists foam food-service bans in the UK nations, Canada, New South Wales and Peru, plus a foam ban in Indonesia from 2030. It lists a ban on plastic cups in Colombia from July 2030. We have not checked these five against primary text for this review."
   }
  ]
 },
 {
  "k": "h",
  "level": 3,
  "text": "US state foam bans"
 },
 {
  "k": "p",
  "runs": [
   {
    "t": "Every law below names cups. Twelve states and DC have them, and California's is the only one tied to a recycling rate."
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
    "t": "New Jersey's temporary exemptions (meat, poultry and fish trays, prepackaged food, and hospital, nursing home and correctional uses) now run to May 4, 2027, under a DEP notice of Mar 12, 2026. Cups have no exemption. Delaware's penalties started on Jul 1, 2026, and its ban covers cups."
   }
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
    "t": "Per-cup charges cost far more than fees on the material. A 12 g paper cup pays well under a cent in producer fees in any market reviewed. A German city tax is €0.50 a cup."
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
        "t": "Single-use plastic cup charge"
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
        "t": "In force since 2024"
       }
      ]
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
        "t": "Legislated in 2022, not in force"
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
        "t": " on single-use plastic-containing cups and lids, since Jan 1, 2024"
       }
      ]
     ],
     [
      [
       {
        "t": "€1.25/kg plastic or composite board, €2.20 polystyrene, €44 EPS, €0.24 paper or bioplastic"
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
        "t": " cup bands"
       }
      ]
     ],
     [
      [
       {
        "t": "PP cups €611/t; PET cups €228/t"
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
      "t": "Poland:",
      "b": 1
     },
     {
      "t": " a single-use plastics clean-up fee of PLN 0.10/kg."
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
    "t": "Customer charges pass through the till, but the outlet must collect, show and remit them. City taxes land on the outlet, which in a franchise system is the franchisee. Producer fees fall on whoever the law names as producer, and for cups that is often not the brand. Oregon's law (ORS 459A.866(3)) makes the first seller of food serviceware into the state the producer, which is usually the cup supplier."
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
    "t": "Something that reaches cups changes every year from 2025 to 2032. 2027 has the most steps: new cup charges and taxes in Europe, California's fee plan, and the EU's first reuse rule."
   }
  ]
 },
 {
  "k": "figure",
  "caption": "Dated steps from the laws and fee programs in this review; India's years are fiscal years, due Mar 31",
  "figure": "timeline"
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
    "t": "Oregon and Colorado are the only places where fee schedules have lines written for cups. The same poly-coated cup pays 2.4 times more in Oregon than in Colorado because Oregon's collection list doesn't accept it."
   }
  ]
 },
 {
  "k": "figure",
  "caption": "Circular Action Alliance 2026 schedules for Oregon and Colorado, as encoded in the Atlas Circular fee database",
  "figure": "fees"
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
        "t": "EU since 2021; 12 US states and DC; India; Tamil Nadu"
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
        "t": "India; dine-in in the Netherlands, and the EU from 2030"
       }
      ]
     ],
     [
      [
       {
        "t": "Italy's CONAI charges €611/t for PP cups. EU food-contact plastic other than PET needs 10% recycled content from 2030 and 25% from 2040."
       }
      ]
     ],
     [
      [
       {
        "t": "Takeaway outside India"
       }
      ]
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
        "t": "Italy's CONAI charges €228/t for PET cups. EU food-contact PET needs 30% recycled content from 2030 and 50% from 2040. Colorado charges pigmented PET 2.9 times its clear rate."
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
        "t": "India by the task force's reading; Tamil Nadu by name"
       }
      ]
     ],
     [
      [
       {
        "t": "Counts as plastic under the EU directive and Poland's charge; California needs it recyclable or compostable by 2032"
       }
      ]
     ],
     [
      [
       {
        "t": "The default outside India"
       }
      ]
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
        "t": "Sweden, if the plastic (PLA included) tops 15%"
       }
      ]
     ],
     [
      [
       {
        "t": "Still plastic in the EU and Poland; no fee rate anywhere"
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
    "t": "A brand can keep one PE-lined paper cup for most of the world. It needs a different answer in India and for dine-in in Europe, and no foam anywhere. The decisions, most urgent first:"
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
      "t": "Take foam out everywhere, lids included.",
      "b": 1
     },
     {
      "t": " Foam cups are banned in 12 US states, DC, the EU and India. California's producer ban has applied since Jan 1, 2025. Check that no lid is extruded polystyrene before the EU adds XPS on Feb 12, 2029."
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
      "t": " Use certified compostable or uncoated paper there. The national reading covers PE-coated cups, and Tamil Nadu bans them by name with Supreme Court backing. New national bans need 10 years' notice, so further change will come from the states."
     }
    ]
   ],
   [
    [
     {
      "t": "Plan dine-in for reuse in Europe.",
      "b": 1
     },
     {
      "t": " The Netherlands already bars single-use plastic cups for dine-in, and the EU follows on Jan 1, 2030. In Italy, dine-in cups must be certified compostable now, with fines from 2030. PPWR also requires takeaway outlets to accept customers' own containers from Feb 12, 2027 and to offer a reusable option from Feb 12, 2028."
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
      "t": " These include Germany's city taxes, Poland's and Bulgaria's customer charges, Spain's separate receipt line and Latvia's cup tax. Each needs the outlet to charge, show and remit the amount. Bulgaria's minimum rises on Jan 1, 2027, and Freiburg narrows its tax to cups the same year."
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
      "t": " No market prices PLA-coated paper below PE-coated. Poland and Sweden count PLA as plastic, and Colorado charges more for compostable coated paper. Use PLA where a law requires certified compostability: India, and dine-in in Italy."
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
      "t": " The EU sets grades in 2028, and fees must follow them about 18 months later. Packaging below grade C is banned from 2030. Lined paper cups' grade is the open question for the European fee bill after 2030."
     }
    ]
   ]
  ]
 },
 {
  "k": "h",
  "level": 2,
  "text": "Gaps, confidence and corrections"
 },
 {
  "k": "p",
  "runs": [
   {
    "t": "The biggest gap is in the world's published data, not ours: no fee schedule anywhere has a rate for PLA-coated paper. Oregon prices rigid PLA at 97¢/lb but has no line for compostable-coated paper."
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
      "t": "Per-cup costs",
      "b": 1
     },
     {
      "t": " use assumed cup weights: 12 g paper, 10 g PP, 14 g PET and 4 g foam."
     }
    ]
   ],
   [
    [
     {
      "t": "California's fees",
      "b": 1
     },
     {
      "t": " aren't set. The Circular Action Alliance submitted its final plan on Oct 13, 2026, and CalRecycle's review runs to late December. Invoices are expected in early 2027. We haven't found a foam rate in the final plan."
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
      "t": " doesn't say how its 15% plastic limit is measured."
     }
    ]
   ],
   [
    [
     {
      "t": "Five markets from our database",
      "b": 1
     },
     {
      "t": " haven't been checked against their law text: the UK nations, Canada, New South Wales, Peru and Indonesia (foam bans), and Colombia (plastic cups)."
     }
    ]
   ],
   [
    [
     {
      "t": "India:",
      "b": 1
     },
     {
      "t": " Kerala's coated-cup ban comes from our November India profile. Tamil Nadu's thermocol cup ban comes from the state board's presentation, not the order."
     }
    ]
   ]
  ]
 },
 {
  "k": "h",
  "level": 3,
  "text": "Corrections made to the Atlas Circular database"
 },
 {
  "k": "p",
  "runs": [
   {
    "t": "All were made on Dec 4, 2026, from the law text, while preparing this review."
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
        "t": "Record"
       }
      ]
     ],
     [
      [
       {
        "t": "What changed"
       }
      ]
     ]
    ]
   },
   {
    "header": false,
    "cells": [
     [
      [
       {
        "t": "US state foam bans"
       }
      ]
     ],
     [
      [
       {
        "t": "Added Maine, Maryland, Vermont, Washington, Virginia, Delaware, Rhode Island, DC and New York. Colorado and Oregon were already there."
       }
      ]
     ]
    ]
   },
   {
    "header": false,
    "cells": [
     [
      [
       {
        "t": "New Jersey S864"
       }
      ]
     ],
     [
      [
       {
        "t": "Status corrected from introduced to enacted, and the foam ban dated May 4, 2022"
       }
      ]
     ]
    ]
   },
   {
    "header": false,
    "cells": [
     [
      [
       {
        "t": "Virginia HB 1902"
       }
      ]
     ],
     [
      [
       {
        "t": "Dates moved to the 2024 budget's Jul 1, 2025 and Jul 1, 2026"
       }
      ]
     ]
    ]
   },
   {
    "header": false,
    "cells": [
     [
      [
       {
        "t": "California SB 54"
       }
      ]
     ],
     [
      [
       {
        "t": "Added the foam rule, the reduction and recycling targets, and the small-business exemption"
       }
      ]
     ]
    ]
   },
   {
    "header": false,
    "cells": [
     [
      [
       {
        "t": "EU PPWR"
       }
      ]
     ],
     [
      [
       {
        "t": "The 2029 entry now says XPS is what's new; EPS has been banned since 2021"
       }
      ]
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
        "t": "Cup \"restriction\" reclassed as the natural resources tax, and added to cost estimates"
       }
      ]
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
        "t": "Per-cup charge added to cost estimates"
       }
      ]
     ]
    ]
   },
   {
    "header": false,
    "cells": [
     [
      [
       {
        "t": "Italy decree-law 143/2026"
       }
      ]
     ],
     [
      [
       {
        "t": "Effective date added (Aug 8, 2026)"
       }
      ]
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
        "t": "Coated-cup reading added to the 2022 ban; recycled-content years moved one year later; Tamil Nadu's ban added"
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
  "text": "Sources"
 },
 {
  "k": "p",
  "runs": [
   {
    "t": "EU and Europe",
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
      "t": "Regulation (EU) 2025/40 (PPWR), Official Journal text",
      "href": "http://publications.europa.eu/resource/celex/32025R0040"
     }
    ]
   ],
   [
    [
     {
      "t": "Directive (EU) 2019/904 (Single-Use Plastics Directive)",
      "href": "http://publications.europa.eu/resource/celex/32019L0904"
     }
    ]
   ],
   [
    [
     {
      "t": "Sweden: Ordinance 2021:996 on single-use products",
      "href": "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/forordning-2021996-om-engangsprodukter_sfs-2021-996/"
     },
     {
      "t": " and "
     },
     {
      "t": "Naturvårdsverket FAQ",
      "href": "https://www.naturvardsverket.se/vagledning-och-stod/plast/engangsplast/fragor-och-svar/"
     }
    ]
   ],
   [
    [
     {
      "t": "Italy: Decree-law 143/2026, text in force Dec 4, 2026",
      "href": "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2026-08-07;143!vig=2026-12-04"
     }
    ]
   ],
   [
    [
     {
      "t": "Latvia: Natural Resources Tax Law",
      "href": "https://likumi.lv/ta/id/124707-dabas-resursu-nodokla-likums"
     }
    ]
   ],
   [
    [
     {
      "t": "Bulgaria: Decree 354/2021 on certain plastic products",
      "href": "https://www.fao.org/faolex/results/details/en/c/LEX-FAOC207012/"
     }
    ]
   ],
   [
    [
     {
      "t": "Spain: Ley 7/2022",
      "href": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-22690"
     }
    ]
   ],
   [
    [
     {
      "t": "Germany: single-use plastics fund ordinance",
      "href": "https://www.gesetze-im-internet.de/ewkfondsv/__2.html"
     },
     {
      "t": ", "
     },
     {
      "t": "Konstanz packaging tax",
      "href": "https://www.konstanz.de/leben+in+konstanz/umwelt/verpackungssteuer"
     },
     {
      "t": ", "
     },
     {
      "t": "Potsdam packaging tax",
      "href": "http://www.potsdam.de/de/wichtige-informationen-zur-verpackungssteuer"
     }
    ]
   ],
   [
    [
     {
      "t": "Italy: CONAI 2026 contribution guide",
      "href": "https://www.conai.org/download/guida-al-contributo-ambientale-2026/"
     }
    ]
   ],
   [
    [
     {
      "t": "Netherlands: Verpact rates",
      "href": "https://www.verpact.nl/nl/tarieven"
     }
    ]
   ],
   [
    [
     {
      "t": "Ireland: Repak 2026 member guide",
      "href": "https://repak.ie/images/uploads/downloads/Repak_Regular_Member_Guide_2026.pdf"
     }
    ]
   ]
  ]
 },
 {
  "k": "p",
  "runs": [
   {
    "t": "India",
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
      "t": "Supreme Court judgment on Tamil Nadu's ban, Oct 20, 2023",
      "href": "https://api.sci.gov.in/supremecourt/2019/25774/25774_2019_8_1501_47917_Judgement_20-Oct-2023.pdf"
     }
    ]
   ],
   [
    [
     {
      "t": "Rajasthan High Court on coated paper cups",
      "href": "https://www.livelaw.in/pdf_upload/2052001129920225-1-474869.pdf"
     }
    ]
   ]
  ]
 },
 {
  "k": "p",
  "runs": [
   {
    "t": "United States",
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
      "t": "California: "
     },
     {
      "t": "CalRecycle on the EPS rule",
      "href": "https://calrecycle.ca.gov/packaging/packaging-epr/eps/"
     },
     {
      "t": ", "
     },
     {
      "t": "CalRecycle FAQ",
      "href": "https://www2.calrecycle.ca.gov/Docs/Web/130851"
     },
     {
      "t": ", "
     },
     {
      "t": "Attorney General's enforcement advisory, Dec 2, 2025",
      "href": "https://oag.ca.gov/system/files/attachments/press-docs/SB%2054%20Foam%20Ban%20Enforcement%20Advisory%2012.2.25%5B1%5D.pdf"
     }
    ]
   ],
   [
    [
     {
      "t": "Maine 38 MRSA § 1572",
      "href": "https://legislature.maine.gov/statutes/38/title38sec1572.html"
     },
     {
      "t": " · "
     },
     {
      "t": "Maryland HB 109",
      "href": "https://mgaleg.maryland.gov/mgawebsite/Legislation/Details/hb0109?ys=2019RS"
     },
     {
      "t": " · "
     },
     {
      "t": "Vermont Act 69",
      "href": "https://legislature.vermont.gov/Documents/2020/Docs/ACTS/ACT069/ACT069%20As%20Enacted.pdf"
     },
     {
      "t": " · "
     },
     {
      "t": "New York DEC",
      "href": "https://dec.ny.gov/environmental-protection/recycling-composting/nys-plastics-reduction-laws/go-foam-free"
     },
     {
      "t": " · "
     },
     {
      "t": "New Jersey P.L. 2020, c. 117",
      "href": "https://pub.njleg.gov/bills/2020/PL20/117_.PDF"
     }
    ]
   ],
   [
    [
     {
      "t": "Washington RCW 70A.245.070",
      "href": "https://app.leg.wa.gov/RCW/default.aspx?cite=70A.245.070"
     },
     {
      "t": " · "
     },
     {
      "t": "Oregon SB 543",
      "href": "https://olis.oregonlegislature.gov/liz/2023R1/Downloads/MeasureDocument/SB543/Enrolled"
     },
     {
      "t": " · "
     },
     {
      "t": "Virginia § 10.1-1424.3",
      "href": "https://law.lis.virginia.gov/vacode/title10.1/chapter14/section10.1-1424.3/"
     },
     {
      "t": " and "
     },
     {
      "t": "2024 budget Item 362",
      "href": "https://budget.lis.virginia.gov/item/2024/2/HB6001/Chapter/1/362/"
     }
    ]
   ],
   [
    [
     {
      "t": "Delaware SB 51",
      "href": "https://legis.delaware.gov/BillDetail/130016"
     },
     {
      "t": " · "
     },
     {
      "t": "Colorado HB21-1162",
      "href": "https://leg.colorado.gov/bills/hb21-1162"
     },
     {
      "t": " · "
     },
     {
      "t": "Rhode Island P.L. 2023, ch. 273",
      "href": "https://webserver.rilegislature.gov/PublicLaws/law23/law23273.htm"
     },
     {
      "t": " · "
     },
     {
      "t": "DC Code § 8-1532",
      "href": "https://code.dccouncil.gov/us/dc/council/code/sections/8-1532"
     }
    ]
   ],
   [
    [
     {
      "t": "Oregon and Colorado fee schedules: "
     },
     {
      "t": "Circular Action Alliance",
      "href": "https://circularactionalliance.org/"
     },
     {
      "t": ", 2026 rates; "
     },
     {
      "t": "Washington 2027 early fees",
      "href": "https://circularactionalliance.org/wa-2027-early-fees"
     }
    ]
   ]
  ]
 }
]
};
