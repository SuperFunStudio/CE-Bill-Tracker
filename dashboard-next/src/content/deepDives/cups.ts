// The cups deep dive, rerun on Dec 10, 2026 under docs/deep-dive-process.md and widened from single-use
// cups to reusable cups too (reuse offers, own-cup fills, dine-in and event reuse rules, cup deposits).
// Written from tmp/deep_dive/cups2/cups_v2.md; figures are drawn by components/deepDive/figures.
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
    "t": "A cup's legal exposure now runs two ways. Single-use rules decide which materials you can still sell and what each cup costs. Reuse rules decide what you must offer alongside it: a reusable cup, a fill of the customer's own cup, or reusable-only service at the table and at events. Foam is banned in most markets we checked. PE-coated paper is still the safe single-use default almost everywhere except India. The reuse duties are where the next costs and the operational changes are."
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
      "t": "Reuse duties already bind in much of Europe.",
      "b": 1
     },
     {
      "t": " Germany and Sweden require an outlet that sells drinks in single-use cups to offer a reusable cup too. Greece, Croatia, Lithuania, Slovenia, Poland, Romania and Latvia require a reusable or plastic-free alternative. The EU makes both the own-cup fill (Feb 12, 2027) and the reusable offer (Feb 12, 2028) law for every takeaway outlet."
     }
    ]
   ],
   [
    [
     {
      "t": "Dine-in is moving to reusable cups.",
      "b": 1
     },
     {
      "t": " France and Luxembourg have required reusable cups for drinks served on the premises since Jan 1, 2023. Croatia requires it in catering, Chile bans plastic single-use cups for on-site drinks, and Korea bans plastic cups in store. The EU bans single-use plastic packaging for dine-in from Jan 1, 2030."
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
      "t": "Per-cup charges outweigh material fees.",
      "b": 1
     },
     {
      "t": " Producer fees on the material come to about 1 to 1.8¢ a cup in Oregon. German city cup taxes are €0.50 a cup. Greece charges €0.04 plus VAT, Poland PLN 0.20, and Bulgaria's minimum rises from BGN 0.20 to 0.25 on Jan 1, 2027. Croatia, Romania and Lithuania bar free plastic cups but don't set the price."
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
      "t": " They have been banned in the EU since Jul 3, 2021, and the ban extends to extruded polystyrene (XPS) on Feb 12, 2029. Twelve US states and DC ban them, as do England, Scotland, Canada, New South Wales, New Zealand, Peru, Ecuador, the UAE and China."
     }
    ]
   ],
   [
    [
     {
      "t": "Plastic-lined paper is under pressure in a few places.",
      "b": 1
     },
     {
      "t": " India's national task force reads its 2022 cups ban as covering coated paper. Hungary has banned cups with more than 10% plastic since Jul 1, 2026, Sweden bans more than 15%, and France caps plastic at 8% now and requires plastic-free cups from Jan 1, 2030."
     }
    ]
   ]
  ]
 },
 {
  "k": "p",
  "runs": [
   {
    "t": "We checked 200 jurisdictions: countries, US states, Canadian provinces, Australian states, the EU and several cities. Rules on cups apply in 88 and partly in 47. We found none in 61 and couldn't confirm 4. On reuse alone, rules apply in 18 and partly in 34. Rates change every year, so check current rates with the scheme or the law before you price."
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
  "text": "Bans and restrictions"
 },
 {
  "k": "p",
  "runs": [
   {
    "t": "Bans hit cups by material, not by format. Foam is banned almost everywhere we checked. Plastic and plastic-lined cups are banned in India, in Hungary above 10% plastic, in France above 8%, and in parts of Europe for dine-in use. Italy is the one market that pushes cups toward PLA."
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
  "k": "h",
  "level": 3,
  "text": "Rest of world"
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
    "t": "Vancouver banned foam cups from Jan 1, 2020 but repealed its ban on Apr 9, 2024, when the province's rule took over."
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
    "t": "New Jersey's temporary exemptions (meat, poultry and fish trays, prepackaged food, and hospital, nursing home and correctional uses) now run to May 4, 2027, under a DEP notice of Mar 12, 2026. Cups have no exemption."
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
    "t": "Per-cup charges cost far more than fees on the material. A 12 g paper cup pays well under a cent in producer fees in any market reviewed. A German city tax is €0.50 a cup. Rates change every year: check current rates with the scheme or the law before you price."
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
  "text": "Timeline"
 },
 {
  "k": "p",
  "runs": [
   {
    "t": "Something that reaches cups changes every year from 2025 to 2032. 2027 has the most steps: new cup charges and taxes in Europe, California's fee plan, and the EU's own-cup rule. 2028 brings the EU reusable-cup offer."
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
  "text": "Gaps, confidence and corrections"
 },
 {
  "k": "p",
  "runs": [
   {
    "t": "The biggest gap is in the world's published data, not ours: no fee schedule anywhere has a rate for PLA-coated paper. On the reuse side, most duties set no price for the reusable cup or the own-cup discount, so the cost depends on how each outlet runs it."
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
      "t": " aren't final. The Circular Action Alliance's 2027 cup rates are published as proposed, pending CalRecycle's decision on the plan."
     }
    ]
   ],
   [
    [
     {
      "t": "Italy's plastic tax",
      "b": 1
     },
     {
      "t": " may move from Jan 1 to Jul 1, 2027 if the budget law passes; we'll recheck in January."
     }
    ]
   ],
   [
    [
     {
      "t": "Korea's cup deposit",
      "b": 1
     },
     {
      "t": " is still in the law at KRW 300, but we couldn't read the current enforcement rule, and the government has announced a paid-cup scheme to replace it."
     }
    ]
   ],
   [
    [
     {
      "t": "Portugal's single-use packaging contribution",
      "b": 1
     },
     {
      "t": " (€0.10 a package, passed on with at least €0.20) is in force on paper, but the order that lists the covered materials hasn't been published, so it isn't charged yet and cups aren't confirmed as covered."
     }
    ]
   ],
   [
    [
     {
      "t": "Flanders",
      "b": 1
     },
     {
      "t": " proposed keeping its PET-bottle and can exception at events past Jan 1, 2025; we couldn't confirm the change was adopted. The cup rule is the same either way."
     }
    ]
   ],
   [
    [
     {
      "t": "The City of Brussels'",
      "b": 1
     },
     {
      "t": " adoption date for its event regulation isn't in the published text."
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
      "t": "Four jurisdictions",
      "b": 1
     },
     {
      "t": " returned no answer we could confirm, and Indonesia's foam rules rest on provincial and ministry notices we rated low confidence."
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
    "t": "We corrected the database from the law text in three rounds: Dec 4, Dec 9 and Dec 10, 2026."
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
        "t": "Added Maine, Maryland, Vermont, Washington, Virginia, Delaware, Rhode Island, DC and New York (Dec 4). Colorado and Oregon were already there."
       }
      ]
     ]
    ]
   },
   {
    "header": false,
    "cells": [
     [
      [
       {
        "t": "New Jersey S864, Virginia HB 1902, California SB 54"
       }
      ]
     ],
     [
      [
       {
        "t": "Status, dates, the foam rule and the reduction and recycling targets corrected (Dec 4); SB 54's reuse and refill floors added (Dec 10)"
       }
      ]
     ]
    ]
   },
   {
    "header": false,
    "cells": [
     [
      [
       {
        "t": "22 laws added (Dec 10)"
       }
      ]
     ],
     [
      [
       {
        "t": "Portugal DL 78/2021, Romania OG 6/2021, Latvia's plastics reduction law, Poland's 2023 product-fee act, Luxembourg's waste law, Brussels' Brudalex and city event regulation, Vienna, Upper Austria, four Swiss rules, Mexico City, Zacatecas, three Uruguay resolutions, Kenya's protected-areas ban, California AB 619, Oregon SB 545, and Vancouver's repealed foam ban"
       }
      ]
     ]
    ]
   },
   {
    "header": false,
    "cells": [
     [
      [
       {
        "t": "41 laws given their missing duties (Dec 10)"
       }
      ]
     ],
     [
      [
       {
        "t": "Mostly reuse duties: France, Belgium, Croatia, Slovakia, Hungary, Spain, Estonia, Lithuania, Türkiye, Germany, Sweden, San Francisco and others; Wales' polystyrene cup-lid ban marked as not in force"
       }
      ]
     ]
    ]
   },
   {
    "header": false,
    "cells": [
     [
      [
       {
        "t": "Status and dates"
       }
      ]
     ],
     [
      [
       {
        "t": "Drafts that had been adopted marked enacted (Finland, Poland, Lithuania, Croatia); start dates added for India, Mexico's circular economy law, Ecuador, Canada and Zambia (Dec 9 and 10)"
       }
      ]
     ]
    ]
   },
   {
    "header": false,
    "cells": [
     [
      [
       {
        "t": "Fees"
       }
      ]
     ],
     [
      [
       {
        "t": "Added Denmark, Greece's coated-paper scope, Hungary, Finland, Norway, Russia, Romania, Poland and São Paulo, plus the 2027 rates for Oregon, Colorado, California and British Columbia; Latvia's polystyrene date corrected"
       }
      ]
     ]
    ]
   },
   {
    "header": false,
    "cells": [
     [
      [
       {
        "t": "EU PPWR, Latvia, Bulgaria, Italy, India"
       }
      ]
     ],
     [
      [
       {
        "t": "2029 entry now says XPS is what's new; Latvia's cup tax reclassed; Bulgaria's charge added; Italy's decree dated; India's coated-cup reading and Tamil Nadu added (Dec 4)"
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
      "t": "Regulation (EU) 2025/40 (PPWR), "
     },
     {
      "t": "Official Journal text",
      "href": "https://eur-lex.europa.eu/eli/reg/2025/40/oj/eng"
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
      "t": "Germany: "
     },
     {
      "t": "VerpackDG § 60",
      "href": "https://www.gesetze-im-internet.de/verpackdg/__60.html"
     },
     {
      "t": " and "
     },
     {
      "t": "§ 61",
      "href": "https://www.gesetze-im-internet.de/verpackdg/__61.html"
     },
     {
      "t": ", "
     },
     {
      "t": "single-use plastics fund ordinance",
      "href": "https://www.gesetze-im-internet.de/ewkfondsv/__2.html"
     },
     {
      "t": ", "
     },
     {
      "t": "Konstanz",
      "href": "https://www.konstanz.de/leben+in+konstanz/umwelt/verpackungssteuer"
     },
     {
      "t": " and "
     },
     {
      "t": "Potsdam",
      "href": "http://www.potsdam.de/de/wichtige-informationen-zur-verpackungssteuer"
     },
     {
      "t": " packaging taxes"
     }
    ]
   ],
   [
    [
     {
      "t": "Sweden: "
     },
     {
      "t": "Ordinance 2021:996 on single-use products",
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
      "t": "France: "
     },
     {
      "t": "Code de l'environnement",
      "href": "https://www.legifrance.gouv.fr/codes/id/LEGITEXT000006074220/"
     }
    ]
   ],
   [
    [
     {
      "t": "Belgium: "
     },
     {
      "t": "Walloon decree of Mar 9, 2023",
      "href": "https://www.ejustice.just.fgov.be/eli/decret/2023/03/09/2023044053/justel"
     },
     {
      "t": ", "
     },
     {
      "t": "Brudalex",
      "href": "https://www.ejustice.just.fgov.be/eli/arrete/2016/12/01/2016031801/justel"
     },
     {
      "t": ", "
     },
     {
      "t": "City of Brussels event regulation",
      "href": "https://www.bruxelles.be/sites/default/files/bxl/Reglement%20PUU%20evnement_2026_VFR_VFinale.pdf"
     }
    ]
   ],
   [
    [
     {
      "t": "Austria: "
     },
     {
      "t": "Vienna Wr. AWG § 10d",
      "href": "https://www.ris.bka.gv.at/Dokumente/LgblAuth/LGBLA_WI_20200415_23/LGBLA_WI_20200415_23.pdf"
     },
     {
      "t": ", "
     },
     {
      "t": "Upper Austria",
      "href": "https://www.land-oberoesterreich.gv.at/270051.htm"
     }
    ]
   ],
   [
    [
     {
      "t": "Switzerland: "
     },
     {
      "t": "Basel-Stadt",
      "href": "https://www.bs.ch/wsu/aue/abteilung-abfall-und-rohstoffe/mehrweggeschirrpflicht"
     },
     {
      "t": ", "
     },
     {
      "t": "Geneva",
      "href": "https://www.geneve.ch/themes/environnement-urbain-espaces-verts/utilisation-espace-public/vaisselle-reutilisable-obligatoire"
     },
     {
      "t": ", "
     },
     {
      "t": "City of Bern",
      "href": "https://www.bern.ch/themen/abfall/zusatzangebote/veranstaltungen"
     }
    ]
   ],
   [
    [
     {
      "t": "Greece: "
     },
     {
      "t": "Law 4736/2020",
      "href": "https://www.e-nomothesia.gr/kat-periballon/nomos-4736-2020-phek-200a-20-10-2020.html"
     },
     {
      "t": " and "
     },
     {
      "t": "Law 4876/2021 art. 77",
      "href": "https://www.taxheaven.gr/law/4876/2021/arthro/77"
     }
    ]
   ],
   [
    [
     {
      "t": "Croatia: "
     },
     {
      "t": "Pravilnik NN 137/2023",
      "href": "https://narodne-novine.nn.hr/clanci/sluzbeni/2023_11_137_1864.html"
     }
    ]
   ],
   [
    [
     {
      "t": "Spain: "
     },
     {
      "t": "Ley 7/2022",
      "href": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-5809"
     },
     {
      "t": " and "
     },
     {
      "t": "RD 1055/2022",
      "href": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-22690"
     }
    ]
   ],
   [
    [
     {
      "t": "Latvia: "
     },
     {
      "t": "Natural Resources Tax Law",
      "href": "https://likumi.lv/ta/id/124707-dabas-resursu-nodokla-likums"
     },
     {
      "t": " and "
     },
     {
      "t": "plastics consumption reduction law",
      "href": "https://likumi.lv/ta/id/323733"
     }
    ]
   ],
   [
    [
     {
      "t": "Slovakia: "
     },
     {
      "t": "Waste Act 79/2015",
      "href": "https://static.slov-lex.sk/static/SK/ZZ/2015/79/20260101.html"
     }
    ]
   ],
   [
    [
     {
      "t": "Italy: "
     },
     {
      "t": "Decree-law 143/2026",
      "href": "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legge:2026-08-07;143!vig=2026-12-04"
     },
     {
      "t": ", "
     },
     {
      "t": "CONAI 2026 contribution guide",
      "href": "https://www.conai.org/download/guida-al-contributo-ambientale-2026/"
     }
    ]
   ],
   [
    [
     {
      "t": "Bulgaria: "
     },
     {
      "t": "Decree 354/2021",
      "href": "https://www.fao.org/faolex/results/details/en/c/LEX-FAOC207012/"
     },
     {
      "t": "; Netherlands: "
     },
     {
      "t": "Verpact rates",
      "href": "https://www.verpact.nl/nl/tarieven"
     },
     {
      "t": "; Türkiye: "
     },
     {
      "t": "Single-Use Plastics Regulation",
      "href": "https://www.resmigazete.gov.tr/eskiler/2026/12/20261205-8.htm"
     }
    ]
   ]
  ]
 },
 {
  "k": "p",
  "runs": [
   {
    "t": "Asia-Pacific, Americas and Africa",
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
      "t": "Supreme Court of India on Tamil Nadu's ban, "
     },
     {
      "t": "Oct 20, 2023",
      "href": "https://api.sci.gov.in/supremecourt/2019/25774/25774_2019_8_1501_47917_Judgement_20-Oct-2023.pdf"
     },
     {
      "t": "; "
     },
     {
      "t": "Rajasthan High Court on coated paper cups",
      "href": "https://www.livelaw.in/pdf_upload/2052001129920225-1-474869.pdf"
     }
    ]
   ],
   [
    [
     {
      "t": "Taiwan: "
     },
     {
      "t": "cup restriction notice",
      "href": "https://gazette.nat.gov.tw/EG_FileManager/eguploadpub/eg032186/ch07/type3/gov60/num22/Eg.pdf"
     },
     {
      "t": "; Korea: "
     },
     {
      "t": "Resource Saving and Recycling Act",
      "href": "https://www.law.go.kr/LSW/lsInfoR.do?lsiSeq=283445&efYd=20260820"
     }
    ]
   ],
   [
    [
     {
      "t": "Chile: "
     },
     {
      "t": "Ley 21.368 as amended",
      "href": "https://www.diariooficial.interior.gob.cl/publicaciones/2026/11/09/44594/01/2899831.pdf"
     },
     {
      "t": "; Toronto: "
     },
     {
      "t": "Municipal Code ch. 702",
      "href": "https://www.toronto.ca/services-payments/recycling-organics-garbage/waste-management/reducing-single-use-takeaway-items/single-use-takeaway-items-reduction-strategy-bylaw/"
     },
     {
      "t": " and "
     },
     {
      "t": "By-law 490-2024",
      "href": "https://www.toronto.ca/legdocs/bylaws/2024/law0490.pdf"
     },
     {
      "t": "; British Columbia: "
     },
     {
      "t": "B.C. Reg. 254/2023",
      "href": "https://www.bclaws.gov.bc.ca/civix/document/id/complete/statreg/254_2023"
     }
    ]
   ],
   [
    [
     {
      "t": "Brazil: "
     },
     {
      "t": "São Paulo Lei 17.261/2020",
      "href": "https://legislacao.prefeitura.sp.gov.br/leis/lei-17261-de-13-de-janeiro-de-2020"
     },
     {
      "t": "; Mexico: "
     },
     {
      "t": "Zacatecas law",
      "href": "https://www.congresozac.gob.mx/coz/images/uploads/20210607135139.pdf"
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
      "t": "Pub. Res. Code § 42057",
      "href": "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PRC&sectionNum=42057"
     },
     {
      "t": ", "
     },
     {
      "t": "AB 619",
      "href": "https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=201920200AB619"
     },
     {
      "t": "; Oregon "
     },
     {
      "t": "SB 545",
      "href": "https://olis.oregonlegislature.gov/liz/2023R1/Downloads/MeasureDocument/SB545/Enrolled"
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
      "t": "Fee schedules: "
     },
     {
      "t": "Circular Action Alliance",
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
 }
]
};
