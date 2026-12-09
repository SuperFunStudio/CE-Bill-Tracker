// The carryout bags deep dive (Dec 8, 2026), moved from its research doc onto the site. Generated from
// the doc's structure like cups.ts. The doc's "errors in our data" and "missing from our data" lists
// are left out: they describe prod gaps, not bag rules, and come back as "corrections made" once fixed.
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
    "t": "A kraft paper bag is legal for takeout in almost every market reviewed. It pays the lowest producer fees of any bag material. Thin plastic bags are banned or charged nearly everywhere, and the bans have moved on to thick film."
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
      "t": "Thick \"reusable\" film is the next format to go.",
      "b": 1
     },
     {
      "t": " California ended it at the point of sale on Jan 1, 2026, and Oregon follows on Jan 1, 2027. New South Wales plans to phase out plastic bags with handles of any thickness from 2028. The UAE went further on Jan 1, 2026 and banned single-use bags of any material, paper included."
     }
    ]
   ],
   [
    [
     {
      "t": "Till charges cost far more than producer fees.",
      "b": 1
     },
     {
      "t": " Producer fees on paper run 2¢ to 9¢ a pound in Oregon and Colorado for 2027, well under a cent a sack. Customer charges run from 5¢ in US states to 25p in Northern Ireland and DKK 4 in Denmark."
     }
    ]
   ],
   [
    [
     {
      "t": "Restaurant coverage is uneven, and it decides the exposure.",
      "b": 1
     },
     {
      "t": " New York, California, Colorado and Delaware leave most restaurant takeout bags out. New Jersey, Vermont, Oregon, Washington, Connecticut, Maine and Rhode Island cover them. Denmark makes even a paper takeaway bag carry its own DKK 4 price."
     }
    ]
   ],
   [
    [
     {
      "t": "Compostable bags help in Southern Europe and hurt elsewhere.",
      "b": 1
     },
     {
      "t": " Italy and Spain require compostable lightweight bags. New South Wales, Victoria, Western Australia, New Zealand, the UAE and Honolulu ban them as plastic."
     }
    ]
   ],
   [
    [
     {
      "t": "Who keeps the money varies.",
      "b": 1
     },
     {
      "t": " In most US states and much of Europe the store keeps the charge. Ireland, Northern Ireland, Greece, Poland, Peru and Colombia make the outlet collect and remit it to the state."
     }
    ]
   ]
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
    "t": "Laws sort bags by thickness, handles and material, not by what they carry. The same 2.25 mil (57 µm) film bag counts as reusable in Washington until 2028. It is banned outright in New Jersey, and the EU calls it a \"thick\" bag."
   }
  ]
 },
 {
  "k": "p",
  "runs": [
   {
    "t": "Two definitions decide most of a restaurant's exposure:"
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
      "t": " Many laws exempt a bag that holds only food prepared to order or unwrapped food. Examples are New Jersey, Rhode Island, New York, the UK nations and Northern Ireland's hot-food rule. A bag holding boxed or wrapped meals usually does not qualify."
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
      "t": " Vermont and Colorado leave paper bags of 30 lb basis weight or less outside the law. Washington needs no charge on paper bags under 882 cubic inches. Most quick-service sacks fall under one or both."
     }
    ]
   ]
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
        "t": "Thin checkout (\"T-shirt\") bag"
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
        "t": "The EU's \"lightweight\" bag, and the target of nearly every ban and charge. Banned in 11 US states and every Hawaii county, and in Austria, France, Germany, Croatia, Cyprus, Malta, Hungary and others. Charged elsewhere in Europe and the UK."
       }
      ]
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
        "t": "LDPE, 2.25 to 4 mil (57 to 102 µm)"
       }
      ]
     ],
     [
      [
       {
        "t": "Allowed as reusable at 4 mil or more in Maine, Rhode Island and Connecticut, and exempt from Virginia's local tax. Washington allows 2.25 mil until 2028, then 4 mil. Banned at any thickness in California (from 2026), New York, New Jersey, Delaware, Vermont and Oregon (from 2027). In the EU, 50 to 99 µm is \"thick\" and over 99 µm \"very thick\"."
       }
      ]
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
        "t": "Exempt from EU charges when needed for hygiene or loose food. Banned for other uses from Jan 1, 2030 under the EU packaging regulation. Germany's new packaging law already catches a thin takeaway bag."
       }
      ]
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
        "t": "Regulated by recycled content and price in the US. The content floors are 40% in Washington, Oregon, Rhode Island and DC, 100% in Colorado, and 50% in California from 2028. Charged in Scotland, Wales, Northern Ireland, Denmark (DKK 4) and Luxembourg."
       }
      ]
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
        "t": "The reusable standard in New Jersey, Delaware, Vermont and New York: stitched handles, 125 uses carrying 22 lb over 175 ft. India sets a 60 GSM floor for non-woven bags."
       }
      ]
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
        "t": "PBAT or PLA blends"
       }
      ]
     ],
     [
      [
       {
        "t": "Required for lightweight bags in Italy and Spain. France requires home-compostable, bio-based bags at 60% bio-based content from 2025. Greece exempts certified compostable bags from its levy. Still \"plastic\" under the Netherlands' and the UK's charges, and banned in Honolulu."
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
  "text": "Bans and restrictions"
 },
 {
  "k": "p",
  "runs": [
   {
    "t": "Thin plastic checkout bags are banned or charged in almost every market reviewed. The live questions are thick film and paper. California ended film \"reusable\" bags on Jan 1, 2026, and Oregon follows on Jan 1, 2027. In the EU, very lightweight bags are banned from Jan 1, 2030, except for hygiene or loose food."
   }
  ]
 },
 {
  "k": "h",
  "level": 3,
  "text": "United States"
 },
 {
  "k": "p",
  "runs": [
   {
    "t": "Eleven states ban plastic carryout bags statewide, and every Hawaii county does too. Restaurants are covered in seven of the eleven. California, New York, Delaware and Colorado leave most restaurant takeout bags out."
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
        "t": "What's banned"
       }
      ]
     ],
     [
      [
       {
        "t": "Restaurants covered?"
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
       },
       {
        "t": ", PRC 42280; replaces SB 270 (2014)"
       }
      ]
     ],
     [
      [
       {
        "t": "All plastic film bags at the point of sale, delivery and curbside included; recycled paper only, at least 50% recycled content from 2028"
       }
      ]
     ],
     [
      [
       {
        "t": "Generally no: covers large grocery stores, pharmacies and licensed convenience stores"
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
        "href": "https://leg.colorado.gov/bills/hb21-1162"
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
        "t": "Mostly no: exempt if it serves individual portions to eat now"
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
       },
       {
        "t": ", as amended by HB 212 (2021)"
       }
      ]
     ],
     [
      [
       {
        "t": "All plastic film carryout bags, any thickness"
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
        "t": "Single-use bags other than recycled paper or reusable (plastic at least 4 mil)"
       }
      ]
     ],
     [
      [
       {
        "t": "Yes for the ban; restaurants are exempt from the fee"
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
        "t": "Plastic film bags at any thickness; paper too in grocery stores of 2,500 sq ft or more"
       }
      ]
     ],
     [
      [
       {
        "t": "Yes, food service businesses are named; bags only for food prepared to order are exempt"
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
        "t": "No: restaurant takeout and delivery bags are expressly exempt"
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
        "href": "https://olis.oregonlegislature.gov/liz/2025R1/Measures/Overview/SB551"
       },
       {
        "t": ", ORS 459A"
       }
      ]
     ],
     [
      [
       {
        "t": "Single-use bags now; from 2027, all plastic film checkout bags, 4 mil included"
       }
      ]
     ],
     [
      [
       {
        "t": "Yes; restaurants may give recycled paper bags free"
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
        "t": "Bags other than reusable (plastic at least 4 mil) or recyclable paper"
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
        "t": "Vermont"
       }
      ]
     ],
     [
      [
       {
        "t": "10 VSA 6691",
        "href": "https://legislature.vermont.gov/statutes/section/10/159/06691"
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
        "t": "Yes, food service establishments are named"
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
       },
       {
        "t": ", as amended by ESHB 1293 (2025)"
       }
      ]
     ],
     [
      [
       {
        "t": "Single-use plastic bags; film reusables must be 2.25 mil with 40% recycled content, 4 mil from 2028"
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
        "t": "Oct 1, 2021; 4 mil Jan 1, 2028"
       }
      ]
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
        "t": "County ordinances, e.g. "
       },
       {
        "t": "Honolulu",
        "href": "https://www.honolulu.gov/env/ref/plastic-bag-ban/"
       }
      ]
     ],
     [
      [
       {
        "t": "Plastic bags, compostable plastic included; film under 10 mil isn't \"reusable\""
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
        "t": "Honolulu 2015, tightened 2020"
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
    "t": "Montgomery County, Maryland, banned plastic carryout bags from Jan 1, 2026. Paper takeout and delivery bags there are exempt from its 10¢ tax. Maryland has no statewide bag law."
   }
  ]
 },
 {
  "k": "p",
  "runs": [
   {
    "t": "At least ten states bar cities from banning bags: Arizona, Florida, Idaho, Michigan, Minnesota (bans only, not fees), Mississippi, Missouri, North Dakota, Oklahoma and Tennessee."
   }
  ]
 },
 {
  "k": "h",
  "level": 3,
  "text": "Europe and the UK"
 },
 {
  "k": "p",
  "runs": [
   {
    "t": "Most of Europe charges for bags rather than banning them, so the charges are in the next section. These are the outright bans and material rules:"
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
        "t": "Takeaway covered?"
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
        "t": " art. 25 and Annex V point 6"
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
        "t": "PPWR art. 25 and Annex V point 3"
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
        "t": "EU"
       }
      ]
     ],
     [
      [
       {
        "t": "PPWR art. 34"
       }
      ]
     ],
     [
      [
       {
        "t": "Each country must hold lightweight bag use to 40 a person a year"
       }
      ]
     ],
     [
      [
       {
        "t": "Through national measures"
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
        "t": "Austria"
       }
      ]
     ],
     [
      [
       {
        "t": "AWG 2002 art. 13j",
        "href": "https://www.ris.bka.gv.at/NormDokument.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20002086&Paragraf=13j"
       }
      ]
     ],
     [
      [
       {
        "t": "All plastic carrier bags, except home-compostable bags under 15 µm and woven reusables"
       }
      ]
     ],
     [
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
        "t": "Wallonia "
       },
       {
        "t": "AGW 6 Jul 2017",
        "href": "https://wallex.wallonie.be/eli/arrete/2017/07/06/2017204145/2017/08/21"
       },
       {
        "t": "; Brussels, Brudalex"
       }
      ]
     ],
     [
      [
       {
        "t": "Single-use plastic bags; reusable means at least 60 µm in Wallonia"
       }
      ]
     ],
     [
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
        "t": "ZGO NN 84/21",
        "href": "https://narodne-novine.nn.hr/clanci/sluzbeni/2021_07_84_1554.html"
       },
       {
        "t": " art. 17"
       }
      ]
     ],
     [
      [
       {
        "t": "Lightweight bags, compostable included; very lightweight bags only for unpackaged food"
       }
      ]
     ],
     [
      [
       {
        "t": "Yes, fast-food outlets are named"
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
        "href": "https://www.mof.gov.cy/mof/gpo/gazette.nsf/6261D3004C850749C22587ED0026E41A/$file/5669%2018%202%202022%20PARARTIMA%203o%20MEROS%20I.pdf"
       }
      ]
     ],
     [
      [
       {
        "t": "Thin bags under 50 µm, replacing the old €0.05 charge"
       }
      ]
     ],
     [
      [
       {
        "t": "Likely"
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
        "t": "Environmental Protection Act 51a",
        "href": "https://www.retsinformation.dk/eli/lta/2024/1093/pdf"
       }
      ]
     ],
     [
      [
       {
        "t": "Plastic bags under 30 µm, except handle-less bags under 15 µm"
       }
      ]
     ],
     [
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
        "t": "Environment Code L.541-15-10 ("
       },
       {
        "t": "summary",
        "href": "https://www.justice.fr/fiche/produits-plastique-interdits"
       },
       {
        "t": ")"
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
        "t": "Yes"
       }
      ]
     ],
     [
      [
       {
        "t": "2016; 60% step Jan 1, 2025"
       }
      ]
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
        "t": "VerpackDG art. 12",
        "href": "https://www.gesetze-im-internet.de/verpackdg/__12.html"
       }
      ]
     ],
     [
      [
       {
        "t": "Lightweight bags under 50 µm; thin bags only for hygiene or loose food"
       }
      ]
     ],
     [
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
        "t": "Hungary"
       }
      ]
     ],
     [
      [
       {
        "t": "Decree 301/2021",
        "href": "https://njt.jog.gov.hu/jogszabaly/2021-301-20-22"
       }
      ]
     ],
     [
      [
       {
        "t": "Lightweight bags (15 to 50 µm) unless biodegradable"
       }
      ]
     ],
     [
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
        "t": "Legislative decree 152/2006 art. 226-bis",
        "href": "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2006-04-03;152~art226bis"
       }
      ]
     ],
     [
      [
       {
        "t": "Lightweight bags must be compostable (EN 13432); very lightweight bags also at least 60% renewable"
       }
      ]
     ],
     [
      [
       {
        "t": "Yes"
       }
      ]
     ],
     [
      [
       {
        "t": "2017; 60% since 2021"
       }
      ]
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
        "t": "Conventional lightweight plastic bags, replaced by paper, natural fiber or bioplastic"
       }
      ]
     ],
     [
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
        "t": "Any supply of bags under 50 µm unless compostable or reusable"
       }
      ]
     ],
     [
      [
       {
        "t": "Yes, phone and web orders included"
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
        "t": "Spain"
       }
      ]
     ],
     [
      [
       {
        "t": "RD 293/2018",
        "href": "https://www.boe.es/buscar/act.php?id=BOE-A-2018-6651"
       },
       {
        "t": " art. 4"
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
        "t": "Yes, home delivery included"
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
        "t": "Wales"
       }
      ]
     ],
     [
      [
       {
        "t": "Single-use Plastic Products Act 2023",
        "href": "https://www.legislation.gov.uk/asc/2023/2/data.xml"
       }
      ]
     ],
     [
      [
       {
        "t": "Plastic bags of 49 µm or less"
       }
      ]
     ],
     [
      [
       {
        "t": "Yes, unpackaged-food bags exempt"
       }
      ]
     ],
     [
      [
       {
        "t": "Enacted, not yet in force"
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
  "k": "p",
  "runs": [
   {
    "t": "Outside the US and Europe, bans are blunter: many cover plastic bags of any thickness. Markets split sharply on compostable bags. India, Mexico City, Tasmania and the ACT exempt them. New South Wales, Victoria, Western Australia, New Zealand, Tanzania and the UAE ban them as plastic."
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
        "t": "What's banned"
       }
      ]
     ],
     [
      [
       {
        "t": "Takeout covered?"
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
        "t": "Compostable bags"
       }
      ]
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
        "t": "Carry bags under 120 µm; non-woven bags under 60 GSM. Any new national ban needs 10 years' notice"
       }
      ]
     ],
     [
      [
       {
        "t": "Yes"
       }
      ]
     ],
     [
      [
       {
        "t": "75 µm Sep 30, 2021; 120 µm Dec 31, 2022"
       }
      ]
     ],
     [
      [
       {
        "t": "Exempt if certified; biodegradable too since "
       },
       {
        "t": "G.S.R. 201(E) of 2024",
        "href": "https://moef.gov.in/storage/tender/GSR201(E)-[14032024]-Plastic-Waste-Mangement-Rules-2024.pdf"
       }
      ]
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
        "t": "G.O. (Ms) 84 of 2018",
        "href": "https://api.sci.gov.in/supremecourt/2019/25774/25774_2019_8_1501_47917_Judgement_20-Oct-2023.pdf"
       }
      ]
     ],
     [
      [
       {
        "t": "Plastic carry bags of any thickness"
       }
      ]
     ],
     [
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
     ],
     [
      [
       {
        "t": "Exempt"
       }
      ]
     ]
    ]
   },
   {
    "header": false,
    "cells": [
     [
      [
       {
        "t": "India: Maharashtra"
       }
      ]
     ],
     [
      [
       {
        "t": "Plastic and Thermocol Notification 2018",
        "href": "https://www.mpcb.gov.in/sites/default/files/plastic-waste/rules/plasticwasteenglish119102020.pdf"
       }
      ]
     ],
     [
      [
       {
        "t": "Plastic bags of any thickness; non-woven under 60 GSM"
       }
      ]
     ],
     [
      [
       {
        "t": "Yes, hotels and caterers named"
       }
      ]
     ],
     [
      [
       {
        "t": "2018"
       }
      ]
     ],
     [
      [
       {
        "t": "Not allowed for retail or takeout"
       }
      ]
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
        "t": "NDRC 2020 No. 80",
        "href": "https://www.gov.cn/zhengce/zhengceku/2020-01/20/content_5470895.htm"
       },
       {
        "t": " and the "
       },
       {
        "t": "2020 No. 1146 annex",
        "href": "https://www.ndrc.gov.cn/xxgk/zcfb/tz/202007/P020200717330031358767.pdf"
       }
      ]
     ],
     [
      [
       {
        "t": "Non-degradable bags in malls, supermarkets, pharmacies and restaurant takeout, by city tier; bags under 25 µm nationwide"
       }
      ]
     ],
     [
      [
       {
        "t": "Yes, takeout is named"
       }
      ]
     ],
     [
      [
       {
        "t": "Cities 2020, prefecture cities 2022, wet markets end of 2025"
       }
      ]
     ],
     [
      [
       {
        "t": "Degradable bags are the promoted alternative"
       }
      ]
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
        "t": "Special zone regulation ("
       },
       {
        "t": "MEE",
        "href": "https://www.mee.gov.cn/ywgz/zcghtjdd/sthjzc/202212/t20221216_1008092.shtml"
       },
       {
        "t": ")"
       }
      ]
     ],
     [
      [
       {
        "t": "All non-biodegradable bags and food-service ware"
       }
      ]
     ],
     [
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
     ],
     [
      [
       {
        "t": "Only certified biodegradable, with logo and trace code"
       }
      ]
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
        "t": "Resource Recycling Act rule, Annex 2",
        "href": "https://www.law.go.kr/LSW/flDownload.do?flSeq=150548343&bylClsCd=110201"
       }
      ]
     ],
     [
      [
       {
        "t": "Bags banned at convenience stores, bakeries and large stores; restaurants may not give them free"
       }
      ]
     ],
     [
      [
       {
        "t": "Restaurants must charge"
       }
      ]
     ],
     [
      [
       {
        "t": "Nov 24, 2022; not enforced since Nov 2023"
       }
      ]
     ],
     [
      [
       {
        "t": "Allowed to Dec 31, 2028"
       }
      ]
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
        "t": "National roadmap: single-use plastic bags, restaurants and cafes named. Jakarta: single-use bags in malls, stores and markets"
       }
      ]
     ],
     [
      [
       {
        "t": "National: yes. Jakarta: mall tenants only"
       }
      ]
     ],
     [
      [
       {
        "t": "Jakarta Jul 1, 2020; national Jan 1, 2030"
       }
      ]
     ],
     [
      [
       {
        "t": "Jakarta: reusable bags only"
       }
      ]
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
        "t": "State rules, e.g. "
       },
       {
        "t": "Penang",
        "href": "https://www.pgc.com.my/?p=2967"
       }
      ]
     ],
     [
      [
       {
        "t": "Plastic bags, fast-food restaurants named"
       }
      ]
     ],
     [
      [
       {
        "t": "Yes"
       }
      ]
     ],
     [
      [
       {
        "t": "Penang Sep 1, 2025; Perak Mar 1, 2026"
       }
      ]
     ],
     [
      [
       {
        "t": "Kuala Lumpur, Putrajaya and Labuan require certified compostable bags"
       }
      ]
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
        "t": "Plastic bags; paper bags too from 2022"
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
     ],
     [
      [
       {
        "t": "Not addressed"
       }
      ]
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
        "t": "Making or importing non-biodegradable bags under 50 µm and 50 × 50 cm; all non-biodegradable packaging after 2030"
       }
      ]
     ],
     [
      [
       {
        "t": "Not named"
       }
      ]
     ],
     [
      [
       {
        "t": "Jan 1, 2026"
       }
      ]
     ],
     [
      [
       {
        "t": "Outside the ban"
       }
      ]
     ]
    ]
   },
   {
    "header": false,
    "cells": [
     [
      [
       {
        "t": "Pakistan: Punjab"
       }
      ]
     ],
     [
      [
       {
        "t": "SUP Regulations 2023",
        "href": "https://epd.punjab.gov.pk/system/files/Plastic%20Regulations-2023.pdf"
       }
      ]
     ],
     [
      [
       {
        "t": "Carry bags under 75 µm or under 20% recycled content; to-go food boxes banned"
       }
      ]
     ],
     [
      [
       {
        "t": "Yes"
       }
      ]
     ],
     [
      [
       {
        "t": "Jun 7, 2023"
       }
      ]
     ],
     [
      [
       {
        "t": "Not addressed"
       }
      ]
     ]
    ]
   },
   {
    "header": false,
    "cells": [
     [
      [
       {
        "t": "Australia: NSW, Victoria, Tasmania, NT"
       }
      ]
     ],
     [
      [
       {
        "t": "e.g. "
       },
       {
        "t": "NSW EPA",
        "href": "https://www.epa.nsw.gov.au/Your-environment/Plastics/About-the-bans"
       }
      ]
     ],
     [
      [
       {
        "t": "Bags with handles of 35 µm or less"
       }
      ]
     ],
     [
      [
       {
        "t": "Yes"
       }
      ]
     ],
     [
      [
       {
        "t": "NSW Jun 1, 2022; others 2011 to 2019"
       }
      ]
     ],
     [
      [
       {
        "t": "Banned in NSW and Victoria; exempt if certified in Tasmania and NT"
       }
      ]
     ]
    ]
   },
   {
    "header": false,
    "cells": [
     [
      [
       {
        "t": "Australia: WA, SA, ACT"
       }
      ]
     ],
     [
      [
       {
        "t": "e.g. "
       },
       {
        "t": "SA guideline",
        "href": "https://www.replacethewaste.sa.gov.au/guideline-bags-and-tags"
       }
      ]
     ],
     [
      [
       {
        "t": "All plastic carry bags with handles, thick ones and plastic-laminated paper included; sewn non-woven PP of 90 g/m² or more allowed"
       }
      ]
     ],
     [
      [
       {
        "t": "Yes"
       }
      ]
     ],
     [
      [
       {
        "t": "WA Jul 1, 2022; ACT Jan 1, 2024; SA Sep 1, 2024"
       }
      ]
     ],
     [
      [
       {
        "t": "Banned in WA; exempt if certified in SA and the ACT"
       }
      ]
     ]
    ]
   },
   {
    "header": false,
    "cells": [
     [
      [
       {
        "t": "Australia: Queensland"
       }
      ]
     ],
     [
      [
       {
        "t": "Waste Reduction and Recycling Act s 99B",
        "href": "https://www.legislation.qld.gov.au/view/whole/html/inforce/2026-06-16/act-2011-031"
       }
      ]
     ],
     [
      [
       {
        "t": "Film bags must be at least 35 µm, 80% recycled and good for 125 uses"
       }
      ]
     ],
     [
      [
       {
        "t": "Yes"
       }
      ]
     ],
     [
      [
       {
        "t": "2018; current rule date unconfirmed"
       }
      ]
     ],
     [
      [
       {
        "t": "Allowed if certified and durable"
       }
      ]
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
        "t": "Plastic and Related Products Regulations 2022",
        "href": "https://faolex.fao.org/docs/pdf/nze208678.pdf"
       }
      ]
     ],
     [
      [
       {
        "t": "Single-use plastic shopping bags; produce bags from 2023"
       }
      ]
     ],
     [
      [
       {
        "t": "Yes"
       }
      ]
     ],
     [
      [
       {
        "t": "Jul 1, 2019; produce bags Jul 1, 2023"
       }
      ]
     ],
     [
      [
       {
        "t": "Banned as plastic"
       }
      ]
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
        "t": "Plastic checkout bags, defined by a durability test, not thickness"
       }
      ]
     ],
     [
      [
       {
        "t": "Yes, takeout bags named in guidance"
       }
      ]
     ],
     [
      [
       {
        "t": "Sale Dec 20, 2023; upheld on appeal Jan 30, 2026 ("
       },
       {
        "t": "ECCC",
        "href": "https://www.canada.ca/en/environment-climate-change/services/managing-reducing-waste/reduce-plastic-waste/single-use-plastic-overview.html"
       },
       {
        "t": ")"
       }
      ]
     ],
     [
      [
       {
        "t": "Treated as plastic"
       }
      ]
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
        "t": "Non-compostable bags at any point of sale"
       }
      ]
     ],
     [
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
     ],
     [
      [
       {
        "t": "Allowed"
       }
      ]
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
        "href": "https://faolex.fao.org/docs/pdf/chi183269.pdf"
       }
      ]
     ],
     [
      [
       {
        "t": "Plastic commerce bags, free or sold, e-commerce delivery included"
       }
      ]
     ],
     [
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
     ],
     [
      [
       {
        "t": "Bio-based bags appear to fall outside"
       }
      ]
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
        "href": "https://cancilleria.gov.co/sites/default/files/Normograma/docs/ley_2232_2022.htm"
       }
      ]
     ],
     [
      [
       {
        "t": "Checkout bags except reusable; bags and containers for takeout liquids from 2030"
       }
      ]
     ],
     [
      [
       {
        "t": "Yes"
       }
      ]
     ],
     [
      [
       {
        "t": "Jul 7, 2024; takeout 2030"
       }
      ]
     ],
     [
      [
       {
        "t": "Allowed if certified"
       }
      ]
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
        "href": "https://faolex.fao.org/docs/pdf/per185435.pdf"
       }
      ]
     ],
     [
      [
       {
        "t": "Bags under 50 µm or 900 cm² (2019); all non-reusable bags (2021)"
       }
      ]
     ],
     [
      [
       {
        "t": "Yes, online sales included"
       }
      ]
     ],
     [
      [
       {
        "t": "Dec 2019; Dec 2021"
       }
      ]
     ],
     [
      [
       {
        "t": "Certified biodegradable bags are tax-exempt"
       }
      ]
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
        "t": "Carry bags need 60% recycled content; free bags banned, delivery included"
       }
      ]
     ],
     [
      [
       {
        "t": "Yes"
       }
      ]
     ],
     [
      [
       {
        "t": "60% from Dec 21, 2024"
       }
      ]
     ],
     [
      [
       {
        "t": "Taxed at half rate"
       }
      ]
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
        "t": "Rio de Janeiro "
       },
       {
        "t": "Lei 5.502",
        "href": "https://faolex.fao.org/docs/pdf/bra179221.pdf"
       },
       {
        "t": "; "
       },
       {
        "t": "São Paulo city Lei 15.374",
        "href": "https://legislacao.prefeitura.sp.gov.br/leis/lei-15374-de-18-de-maio-de-2011"
       }
      ]
     ],
     [
      [
       {
        "t": "Rio: replacement bags over 51% renewable. São Paulo: plastic bags"
       }
      ]
     ],
     [
      [
       {
        "t": "Yes"
       }
      ]
     ],
     [
      [
       {
        "t": "São Paulo 2011; Rio 2019 to 2020"
       }
      ]
     ],
     [
      [
       {
        "t": "Required in Rio; São Paulo bans \"biodegradable\" labels"
       }
      ]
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
       }
      ]
     ],
     [
      [
       {
        "t": "All plastic carrier and flat bags; non-woven bags need NEMA approval"
       }
      ]
     ],
     [
      [
       {
        "t": "Yes"
       }
      ]
     ],
     [
      [
       {
        "t": "Aug 28, 2017"
       }
      ]
     ],
     [
      [
       {
        "t": "Unclear under 2024 rules"
       }
      ]
     ]
    ]
   },
   {
    "header": false,
    "cells": [
     [
      [
       {
        "t": "Rwanda, Tanzania"
       }
      ]
     ],
     [
      [
       {
        "t": "Rwanda Law 17/2019",
        "href": "https://rwandalii.org/akn/rw/act/law/2019/17/eng@2019-09-23"
       },
       {
        "t": "; "
       },
       {
        "t": "Tanzania GN 291/2022",
        "href": "https://faolex.fao.org/docs/pdf/tan215725.pdf"
       }
      ]
     ],
     [
      [
       {
        "t": "All plastic carry bags; Rwanda bans takeaway containers too"
       }
      ]
     ],
     [
      [
       {
        "t": "Yes"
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
        "t": "Rwanda by permit only; banned in Tanzania"
       }
      ]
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
        "t": "PE and PP bags of 30 µm or less"
       }
      ]
     ],
     [
      [
       {
        "t": "Yes"
       }
      ]
     ],
     [
      [
       {
        "t": "Jun 27, 2019"
       }
      ]
     ],
     [
      [
       {
        "t": "Outside the ban"
       }
      ]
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
        "t": "Bags under 24 µm; recycled content 75% now, 100% from Jan 1, 2027"
       }
      ]
     ],
     [
      [
       {
        "t": "Yes"
       }
      ]
     ],
     [
      [
       {
        "t": "100% step Jan 1, 2027"
       }
      ]
     ],
     [
      [
       {
        "t": "Levied like plastic"
       }
      ]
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
        "t": "Federal resolution 380/2022; Dubai "
       },
       {
        "t": "Resolution 124/2023",
        "href": "https://dlp.dubai.gov.ae/Legislation%20Reference/2023/Executive%20Council%20Resolution%20No.%20%28124%29%20of%202023%20Regulating%20the%20Use%20of%20Single-use%20Products.html"
       }
      ]
     ],
     [
      [
       {
        "t": "Single-use plastic bags from 2024; single-use bags of any material, paper included, from 2026. Dubai: bags under 57 µm"
       }
      ]
     ],
     [
      [
       {
        "t": "Yes, Dubai names restaurants and delivery"
       }
      ]
     ],
     [
      [
       {
        "t": "Jan 1, 2024; Jan 1, 2026"
       }
      ]
     ],
     [
      [
       {
        "t": "Banned"
       }
      ]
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
        "t": "SASO technical regulation"
       }
      ]
     ],
     [
      [
       {
        "t": "Disposable PE and PP up to 250 µm must be oxo-biodegradable"
       }
      ]
     ],
     [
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
     ],
     [
      [
       {
        "t": "Oxo is required; compostable not addressed"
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
  "text": "Fees and charges"
 },
 {
  "k": "p",
  "runs": [
   {
    "t": "For a bag, the till charge is the cost that counts. Producer fees on a paper sack come to well under a cent in the US. Customer charges run from 5¢ in US states to 25p in Northern Ireland and DKK 4 in Denmark."
   }
  ]
 },
 {
  "k": "p",
  "runs": [
   {
    "t": "Who keeps the money matters as much as the amount. Where the retailer keeps it, the charge is a price floor the brand can pass through. Where it's a state levy, the outlet collects, records and remits it, and in a franchise system that outlet is the franchisee."
   }
  ]
 },
 {
  "k": "h",
  "level": 3,
  "text": "Charges per bag: United States"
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
        "t": "Who keeps it"
       }
      ]
     ],
     [
      [
       {
        "t": "Restaurants"
       }
      ]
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
        "t": "8¢ paper, 12¢ film from Jan 1, 2026; plus a 4¢ penalty on film of 4 mil or more to Dec 31, 2027"
       }
      ]
     ],
     [
      [
       {
        "t": "Retailer; the penalty goes to the state"
       }
      ]
     ],
     [
      [
       {
        "t": "Covered; small paper sacks need no charge"
       }
      ]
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
        "t": "10¢ minimum; cities may set more"
       }
      ]
     ],
     [
      [
       {
        "t": "Store keeps 40%, 60% goes to the city or county"
       }
      ]
     ],
     [
      [
       {
        "t": "Most are exempt"
       }
      ]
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
        "t": "Recycled paper bags"
       }
      ]
     ],
     [
      [
       {
        "t": "10¢ minimum"
       }
      ]
     ],
     [
      [
       {
        "t": "Store"
       }
      ]
     ],
     [
      [
       {
        "t": "Only covered stores"
       }
      ]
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
        "t": "10¢ minimum"
       }
      ]
     ],
     [
      [
       {
        "t": "Store or food service establishment"
       }
      ]
     ],
     [
      [
       {
        "t": "Covered"
       }
      ]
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
        "t": "Recycled paper (retail); 4 mil film until 2027"
       }
      ]
     ],
     [
      [
       {
        "t": "5¢ minimum"
       }
      ]
     ],
     [
      [
       {
        "t": "Retailer"
       }
      ]
     ],
     [
      [
       {
        "t": "Restaurants may give paper free"
       }
      ]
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
        "t": "Recycled paper and plastic reusables"
       }
      ]
     ],
     [
      [
       {
        "t": "5¢ minimum"
       }
      ]
     ],
     [
      [
       {
        "t": "Retailer"
       }
      ]
     ],
     [
      [
       {
        "t": "Restaurants exempt from the fee"
       }
      ]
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
        "t": "Paper and plastic carryout bags"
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
        "t": "Business keeps 1¢, the rest goes to the Anacostia River fund"
       }
      ]
     ],
     [
      [
       {
        "t": "Restaurant paper takeout bags are excluded"
       }
      ]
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
        "t": "Paper bags in NYC, Suffolk, Tompkins, Albany County and others"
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
        "t": "40% to the locality, the rest to the state"
       }
      ]
     ],
     [
      [
       {
        "t": "Restaurant prepared-food bags are exempt"
       }
      ]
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
        "t": "Paper and other carryout bags"
       }
      ]
     ],
     [
      [
       {
        "t": "10¢ from Jan 1, 2026"
       }
      ]
     ],
     [
      [
       {
        "t": "Retailer keeps 5¢"
       }
      ]
     ],
     [
      [
       {
        "t": "Takeout and delivery paper bags are exempt"
       }
      ]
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
        "t": "Plastic bags under 4 mil, where adopted (Richmond from Jan 1, 2026)"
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
        "t": "Retailer keeps 1¢, the locality the rest"
       }
      ]
     ],
     [
      [
       {
        "t": "Only grocery, convenience and drug stores"
       }
      ]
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
        "t": "7¢"
       }
      ]
     ],
     [
      [
       {
        "t": "Store keeps 2¢"
       }
      ]
     ],
     [
      [
       {
        "t": "Restaurant takeout bags are excluded"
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
  "text": "Charges per bag: Europe and the UK"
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
        "t": "Who keeps it"
       }
      ]
     ],
     [
      [
       {
        "t": "Takeaway"
       }
      ]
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
        "t": "25p minimum ("
       },
       {
        "t": "NISR 2022/33",
        "href": "https://www.legislation.gov.uk/nisr/2022/33/data.xml"
       },
       {
        "t": ")"
       }
      ]
     ],
     [
      [
       {
        "t": "Levy paid to DAERA, the state"
       }
      ]
     ],
     [
      [
       {
        "t": "Bags for hot food to eat off the premises are exempt"
       }
      ]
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
        "t": "Plastic bags with handles, 70 µm or thinner"
       }
      ]
     ],
     [
      [
       {
        "t": "10p minimum ("
       },
       {
        "t": "SI 2015/776",
        "href": "https://www.legislation.gov.uk/uksi/2015/776/data.xml"
       },
       {
        "t": ")"
       }
      ]
     ],
     [
      [
       {
        "t": "Seller, who must report the proceeds"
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
        "t": "10p minimum ("
       },
       {
        "t": "SSI 2014/161",
        "href": "https://www.legislation.gov.uk/ssi/2014/161/data.xml"
       },
       {
        "t": ")"
       }
      ]
     ],
     [
      [
       {
        "t": "Supplier"
       }
      ]
     ],
     [
      [
       {
        "t": "Charged; unpackaged-food bags exempt"
       }
      ]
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
        "t": "5p minimum ("
       },
       {
        "t": "WSI 2010/2880",
        "href": "https://www.legislation.gov.uk/wsi/2010/2880/data.xml"
       },
       {
        "t": ")"
       }
      ]
     ],
     [
      [
       {
        "t": "Seller"
       }
      ]
     ],
     [
      [
       {
        "t": "Charged; unpackaged-food bags exempt"
       }
      ]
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
        "t": "Plastic carrier bags"
       }
      ]
     ],
     [
      [
       {
        "t": "€0.22 ("
       },
       {
        "t": "Revenue",
        "href": "https://revenue.ie/en/companies-and-charities/plastic-bag-environmental-levy/index.aspx"
       },
       {
        "t": ")"
       }
      ]
     ],
     [
      [
       {
        "t": "Levy to Revenue, the state"
       }
      ]
     ],
     [
      [
       {
        "t": "Charged"
       }
      ]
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
        "t": "Bags with handles of any material"
       }
      ]
     ],
     [
      [
       {
        "t": "DKK 4 minimum, VAT included ("
       },
       {
        "t": "plastikviden.dk",
        "href": "https://plastikviden.dk/guides-til-forbrugere/regler/regler-om-baereposer"
       },
       {
        "t": ")"
       }
      ]
     ],
     [
      [
       {
        "t": "Retailer"
       }
      ]
     ],
     [
      [
       {
        "t": "A paper takeaway bag must be priced on its own, not bundled into the meal"
       }
      ]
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
        "t": "All plastic bags except certified compostable"
       }
      ]
     ],
     [
      [
       {
        "t": "€0.07 plus VAT ("
       },
       {
        "t": "Law 4496/2017 art. 6",
        "href": "https://www.lawspot.gr/nomothesia/n-4496-2017/arthro-6-nomos-4496-2017/"
       },
       {
        "t": ")"
       }
      ]
     ],
     [
      [
       {
        "t": "Levy to the tax authority"
       }
      ]
     ],
     [
      [
       {
        "t": "Not named"
       }
      ]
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
        "t": "Light bags (50 µm or less); very light bags"
       }
      ]
     ],
     [
      [
       {
        "t": "€0.08 light, €0.04 very light ("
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
        "t": "Producer contribution, passed on and itemised"
       }
      ]
     ],
     [
      [
       {
        "t": "Bags in contact with food are exempt"
       }
      ]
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
        "t": "Plastic bags of any thickness, except under 15 µm for hygiene"
       }
      ]
     ],
     [
      [
       {
        "t": "PLN 0.20 ("
       },
       {
        "t": "Dz.U. 2019 poz. 1639",
        "href": "https://api.sejm.gov.pl/eli/acts/DU/2019/1639"
       },
       {
        "t": ")"
       }
      ]
     ],
     [
      [
       {
        "t": "Retailer remits it to the state budget"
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
        "t": "Plastic bags at any point of sale"
       }
      ]
     ],
     [
      [
       {
        "t": "TRY 1.00 fixed price for 2026"
       }
      ]
     ],
     [
      [
       {
        "t": "Retailer"
       }
      ]
     ],
     [
      [
       {
        "t": "Restaurants and cafes are named, phone and online orders too"
       }
      ]
     ]
    ]
   },
   {
    "header": false,
    "cells": [
     [
      [
       {
        "t": "Netherlands, Czechia, Slovakia, Slovenia, Belgium (Flanders), Lithuania, Estonia"
       }
      ]
     ],
     [
      [
       {
        "t": "Plastic bags may not be given free"
       }
      ]
     ],
     [
      [
       {
        "t": "Retailer sets it; Dutch guide price €0.25"
       }
      ]
     ],
     [
      [
       {
        "t": "Retailer"
       }
      ]
     ],
     [
      [
       {
        "t": "Covered"
       }
      ]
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
        "t": "Bags of any material, plus single-use cups and food containers, may not be free"
       }
      ]
     ],
     [
      [
       {
        "t": "Retailer sets it"
       }
      ]
     ],
     [
      [
       {
        "t": "Retailer"
       }
      ]
     ],
     [
      [
       {
        "t": "Covered from Jan 1, 2025"
       }
      ]
     ]
    ]
   },
   {
    "header": false,
    "cells": [
     [
      [
       {
        "t": "Italy, Spain"
       }
      ]
     ],
     [
      [
       {
        "t": "Lightweight bags must be charged and shown on the receipt"
       }
      ]
     ],
     [
      [
       {
        "t": "Retailer sets it; Spain's guide is €0.05 to €0.15"
       }
      ]
     ],
     [
      [
       {
        "t": "Retailer"
       }
      ]
     ],
     [
      [
       {
        "t": "Covered"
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
  "text": "Taxes and levies by weight"
 },
 {
  "k": "p",
  "runs": [
   {
    "t": "These fall on whoever places the bag on the market: usually the supplier, unless the brand imports."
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
        "t": "Packaging excise"
       }
      ]
     ],
     [
      [
       {
        "t": "DKK 73.46/kg plastic, DKK 33.39/kg paper"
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
        "t": "Natural resources tax"
       }
      ]
     ],
     [
      [
       {
        "t": "€4.80/kg lightweight bags, €1.50/kg for 50 µm or more"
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
        "t": "Single-use plastics fund levy ("
       },
       {
        "t": "EWKFondsV",
        "href": "https://www.gesetze-im-internet.de/ewkfondsv/__2.html"
       },
       {
        "t": ")"
       }
      ]
     ],
     [
      [
       {
        "t": "€3.801/kg lightweight carrier bags"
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
        "t": "Product fee"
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
        "t": ", on bags under 30% recycled plastic"
       }
      ]
     ],
     [
      [
       {
        "t": "£228.82/tonne from Apr 1, 2026"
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
        "t": "Plastic packaging tax ("
       },
       {
        "t": "Ley 7/2022",
        "href": "https://www.boe.es/buscar/act.php?id=BOE-A-2022-5809"
       },
       {
        "t": ")"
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
        "t": "Plastic tax ("
       },
       {
        "t": "L. 160/2019",
        "href": "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:2019-12-27;160"
       },
       {
        "t": "); compostable items excluded"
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
        "t": "Starts Jan 1, 2027; the 2027 budget bill may move it to Jul 1"
       }
      ]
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
        "t": "GEKAP recovery fee ("
       },
       {
        "t": "Tebliğ 2026/1",
        "href": "https://www.resmigazete.gov.tr/eskiler/2025/12/20251230-6-1.pdf"
       },
       {
        "t": ")"
       }
      ]
     ],
     [
      [
       {
        "t": "TRY 1.07 per bag"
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
  "text": "Producer (EPR) fees"
 },
 {
  "k": "p",
  "runs": [
   {
    "t": "Packaging EPR fees price film and paper by weight; the material section compares them. Who the producer is differs by state:"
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
      "t": " treats a restaurant's takeout bag as food serviceware. The producer is the first seller into the state, usually the bag supplier."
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
      "t": " make the franchisor the producer of unbranded packaging used by its in-state franchisees."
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
      "t": " puts unbranded packaging on the maker of the product it carries, but exempts an individual retail food business at a physical location."
     }
    ]
   ]
  ]
 },
 {
  "k": "h",
  "level": 3,
  "text": "Charges per bag: rest of the world"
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
        "t": "Who keeps it"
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
        "t": "Japan"
       }
      ]
     ],
     [
      [
       {
        "t": "Mandatory charge on plastic bags with handles ("
       },
       {
        "t": "ordinance",
        "href": "https://laws.e-gov.go.jp/api/1/lawdata/418M60000740001"
       },
       {
        "t": ")"
       }
      ]
     ],
     [
      [
       {
        "t": "At least ¥1; retailer sets it"
       }
      ]
     ],
     [
      [
       {
        "t": "Retailer"
       }
      ]
     ],
     [
      [
       {
        "t": "Covered, per a METI interview; bags of 50 µm or more, marine-biodegradable or 25% biomass are exempt"
       }
      ]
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
        "t": "Restaurants may not give bags free"
       }
      ]
     ],
     [
      [
       {
        "t": "Business sets it"
       }
      ]
     ],
     [
      [
       {
        "t": "Business"
       }
      ]
     ],
     [
      [
       {
        "t": "Covered"
       }
      ]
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
        "t": "Retail charge in malls, supermarkets and markets ("
       },
       {
        "t": "2008 Order No. 8",
        "href": "https://www.ndrc.gov.cn/xxgk/zcfb/fzggwl/200805/t20080528_960713.html"
       },
       {
        "t": ")"
       }
      ]
     ],
     [
      [
       {
        "t": "Not below cost"
       }
      ]
     ],
     [
      [
       {
        "t": "Retailer"
       }
      ]
     ],
     [
      [
       {
        "t": "Restaurants are outside the charge"
       }
      ]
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
        "t": "Bag consumption tax, ICBPER ("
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
        "t": "PEN 0.50 since 2023"
       }
      ]
     ],
     [
      [
       {
        "t": "Collected for the treasury"
       }
      ]
     ],
     [
      [
       {
        "t": "Covered, service businesses included"
       }
      ]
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
        "t": "National bag consumption tax ("
       },
       {
        "t": "DIAN",
        "href": "https://www.dian.gov.co/Prensa/Paginas/Impuesto%20Nacional%20al%20Consumo%20de%20Bolsas%20Pl%C3%A1sticas.aspx"
       },
       {
        "t": ")"
       }
      ]
     ],
     [
      [
       {
        "t": "COP 73 in 2026 (unconfirmed)"
       }
      ]
     ],
     [
      [
       {
        "t": "Remitted to DIAN"
       }
      ]
     ],
     [
      [
       {
        "t": "Covered, delivery included"
       }
      ]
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
        "t": "Excise tax, ICE ("
       },
       {
        "t": "SRI resolution",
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
        "t": "USD 0.08; half rate for compostable bags"
       }
      ]
     ],
     [
      [
       {
        "t": "State; franchisees collect it"
       }
      ]
     ],
     [
      [
       {
        "t": "Covered"
       }
      ]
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
        "t": "Plastic bag levy ("
       },
       {
        "t": "SARS",
        "href": "https://www.sars.gov.za/legal-lprim-ce-sch1p3a-schedule-no-1-part-3a"
       },
       {
        "t": ")"
       }
      ]
     ],
     [
      [
       {
        "t": "32c a bag, paid by the maker or importer; retailers set their own till price"
       }
      ]
     ],
     [
      [
       {
        "t": "State (levy); retailer (till price)"
       }
      ]
     ],
     [
      [
       {
        "t": "Covered"
       }
      ]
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
        "t": "State minimum charge where bags are still allowed"
       }
      ]
     ],
     [
      [
       {
        "t": "20 sen (unconfirmed)"
       }
      ]
     ],
     [
      [
       {
        "t": "Retailer"
       }
      ]
     ],
     [
      [
       {
        "t": "Varies by state"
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
  "caption": "Bag rules by year and region, 2026 to 2032 · from the law texts cited on this page",
  "figure": "bag-timeline"
 },
 {
  "k": "p",
  "runs": [
   {
    "t": "The US steps are about film; Europe's are about reuse and very thin bags. Each year from 2026 to 2028 has at least one step that reaches restaurant takeout."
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
    "t": "Kraft paper is the one bag material that is legal almost everywhere and cheapest in producer fees. Its costs are recycled-content rules and till charges. Thick film is the material on its way out, and compostable film works only where the law asks for it."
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
        "t": "Banned in 11 US states and most of the EU; charged in the UK, Ireland and much of Europe"
       }
      ]
     ],
     [
      [
       {
        "t": "Germany's fund levy is €3.801/kg; Latvia taxes it at €4.80/kg"
       }
      ]
     ],
     [
      [
       {
        "t": "High: no market reviewed is loosening rules on it"
       }
      ]
     ]
    ]
   },
   {
    "header": false,
    "cells": [
     [
      [
       {
        "t": "Thick LDPE film (2.25 to 4 mil)"
       }
      ]
     ],
     [
      [
       {
        "t": "Ends in California (2026) and Oregon (2027). Washington needs 4 mil and 40% recycled content from 2028. Banned at any thickness in New York, New Jersey, Delaware and Vermont"
       }
      ]
     ],
     [
      [
       {
        "t": "Producer fees of 12¢ (Oregon) to 62¢ (Colorado) a pound in 2027. UK plastic tax unless 30% recycled. The EU requires 35% recycled content from 2030"
       }
      ]
     ],
     [
      [
       {
        "t": "High in the US; medium in Europe, where thick bags are only charged"
       }
      ]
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
        "t": "Recycled-content floors: 40% in Washington, Oregon, Rhode Island and DC, 50% in California from 2028, 100% in Colorado. Grocery stores in New Jersey may not hand it out"
       }
      ]
     ],
     [
      [
       {
        "t": "The lowest producer fees: 2¢ (Oregon) to 9¢ (Colorado) a pound. Denmark's excise is DKK 33.39/kg. Charged in Scotland, Wales, Northern Ireland, Denmark and Luxembourg"
       }
      ]
     ],
     [
      [
       {
        "t": "Low; the EU will report on paper substitution by Feb 12, 2032"
       }
      ]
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
        "t": "Treated as reusable in most US laws if it has stitched handles; India sets a 60 GSM floor"
       }
      ]
     ],
     [
      [
       {
        "t": "Not priced as packaging when sold as a reusable bag"
       }
      ]
     ],
     [
      [
       {
        "t": "Low"
       }
      ]
     ]
    ]
   },
   {
    "header": false,
    "cells": [
     [
      [
       {
        "t": "Compostable film (PBAT, PLA)"
       }
      ]
     ],
     [
      [
       {
        "t": "Required for lightweight bags in Italy and Spain, and must be home-compostable in France. Banned in Honolulu and in Croatia's lightweight-bag ban"
       }
      ]
     ],
     [
      [
       {
        "t": "Exempt from the EU's recycled-content rule, Italy's plastic tax and Greece's levy. Pays 56¢ (Oregon) and 27¢ (Colorado) a pound in 2027"
       }
      ]
     ],
     [
      [
       {
        "t": "Medium: right in Southern Europe, costly or banned elsewhere"
       }
      ]
     ]
    ]
   }
  ]
 },
 {
  "k": "figure",
  "caption": "Circular Action Alliance 2027 Oregon fee and Colorado dues schedules, published Oct 1, 2026",
  "figure": "bag-fees"
 },
 {
  "k": "p",
  "runs": [
   {
    "t": "In both states, film pays 6 or 7 times paper's rate. Compostable film saves money only in Colorado."
   }
  ]
 },
 {
  "k": "p",
  "runs": [
   {
    "t": "Per bag, producer fees stay small. At Colorado's 2027 rates, a 25 g paper sack pays about 0.5¢ and a 50 g thick film bag about 6.8¢. Both weights are assumptions, not measurements."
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
    "t": "A brand can run one recycled kraft paper bag across most of the world. It needs a different answer in the Gulf and in parts of India, and a charge at the till in a growing list of markets. The decisions, most urgent first:"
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
      "t": "Make recycled kraft paper the default takeout bag, and set the spec to the highest floor.",
      "b": 1
     },
     {
      "t": " That is 50% recycled content (California from 2028), printed with the recycled share as Washington and California require. Colorado's 100% rule binds only stores, not restaurants."
     }
    ]
   ],
   [
    [
     {
      "t": "Take thick film out of the US by Jan 1, 2027.",
      "b": 1
     },
     {
      "t": " Oregon ends it for restaurants then, and California has already ended it for covered stores. Washington allows film only at 4 mil with 40% recycled content from 2028, which isn't worth keeping."
     }
    ]
   ],
   [
    [
     {
      "t": "Give the UAE its own bag now.",
      "b": 1
     },
     {
      "t": " Single-use bags of any material, paper included, have been banned since Jan 1, 2026. Dubai's rule names restaurants and delivery and defines single-use as under 57 µm."
     }
    ]
   ],
   [
    [
     {
      "t": "Build per-bag charges into tills, delivery apps and franchise agreements.",
      "b": 1
     },
     {
      "t": " Denmark needs a separate DKK 4 price even on a paper takeaway bag, and Northern Ireland a 25p levy on cold-food bags. Ireland, Greece, Poland, Peru, Colombia and Ecuador add state levies that the outlet collects and remits; in a franchise system, that is the franchisee."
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
      "t": " That means Italy, Spain's lightweight bags, France's non-checkout bags, and Malaysia's federal territories. Don't roll them out in New South Wales, Victoria, Western Australia, New Zealand or the UAE, where they're banned as plastic."
     }
    ]
   ],
   [
    [
     {
      "t": "Keep India on certified compostable or 120 µm bags, and on paper in Tamil Nadu and Maharashtra.",
      "b": 1
     },
     {
      "t": " Both states ban plastic bags of any thickness."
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
      "t": "Check who the producer is in each EPR state.",
      "b": 1
     },
     {
      "t": " Oregon treats takeout bags as food serviceware, so the bag supplier pays. Washington, Minnesota and Maine put unbranded packaging on the franchisor."
     }
    ]
   ]
  ]
 },
 {
  "k": "h",
  "level": 2,
  "text": "Gaps and confidence"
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
      "t": "Per-bag fee figures",
      "b": 1
     },
     {
      "t": " use assumed weights: 25 g for a paper sack and 50 g for a thick film bag."
     }
    ]
   ],
   [
    [
     {
      "t": "Oregon and Colorado's 2026 fee rates",
      "b": 1
     },
     {
      "t": " sit behind the Circular Action Alliance producer portal, so this review uses the public 2027 schedules."
     }
    ]
   ],
   [
    [
     {
      "t": "California:",
      "b": 1
     },
     {
      "t": " whether SB 1053 sets a recycled-content floor for paper in 2026 and 2027, before the 50% step in 2028. Also who keeps the 10¢ under the new text."
     }
    ]
   ],
   [
    [
     {
      "t": "New York:",
      "b": 1
     },
     {
      "t": " whether restaurant paper takeout bags always escape the 5¢ local fee. The law names only plastic restaurant bags; New York City's guidance exempts all prepared-food bags."
     }
    ]
   ],
   [
    [
     {
      "t": "Washington:",
      "b": 1
     },
     {
      "t": " the Department of Ecology says small paper bags need no charge, but the 2026 statute text drops the 882 cu in qualifier. HB 2284 (2026) would cancel the 2028 4 mil step; its outcome is unknown."
     }
    ]
   ],
   [
    [
     {
      "t": "Dates seen only in secondary sources or not read in full:",
      "b": 1
     },
     {
      "t": " Rhode Island 2024, Maine's 2021 enforcement, Queensland's current rule, New Zealand's 2019 ban, and Chicago's rate (7¢, or 10¢ from 2025)."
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
      "t": " Colombia COP 73, Ecuador USD 0.08, Türkiye's TRY 1.00 till price, Malaysia's 20 sen and the UAE's 2026 any-material ban."
     }
    ]
   ],
   [
    [
     {
      "t": "Ireland:",
      "b": 1
     },
     {
      "t": " the narrowed exemptions under S.I. 698/2023 come from a search snippet. Wales has announced no date for its bag ban."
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
      "t": " is not stated in the law for France, Greece, Poland, Cyprus and Japan."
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
    "t": "All were made on Dec 8, 2026, from the law text, while preparing this review."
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
        "t": "US statewide bag laws"
       }
      ]
     ],
     [
      [
       {
        "t": "Added California SB 1053, Oregon HB 2509, Maine LD 1532, Rhode Island H 7065, and the bag laws in New York's and Connecticut's 2019 budgets, each with its law text"
       }
      ]
     ]
    ]
   },
   {
    "header": false,
    "cells": [
     [
      [
       {
        "t": "Per-bag charges"
       }
      ]
     ],
     [
      [
       {
        "t": "Added England, Scotland, Wales, Northern Ireland, Ireland, Portugal, Greece, Poland's PLN 0.20 rate and DC's 5¢ fee, each citing the law"
       }
      ]
     ]
    ]
   },
   {
    "header": false,
    "cells": [
     [
      [
       {
        "t": "Oregon and Colorado"
       }
      ]
     ],
     [
      [
       {
        "t": "Added the 2027 fee schedules for bag materials"
       }
      ]
     ]
    ]
   },
   {
    "header": false,
    "cells": [
     [
      [
       {
        "t": "Maryland SB 313 (2020)"
       }
      ]
     ],
     [
      [
       {
        "t": "Status corrected from passed to failed"
       }
      ]
     ]
    ]
   },
   {
    "header": false,
    "cells": [
     [
      [
       {
        "t": "Germany VerpackG; Sweden 2016:1041"
       }
      ]
     ],
     [
      [
       {
        "t": "Marked repealed"
       }
      ]
     ]
    ]
   },
   {
    "header": false,
    "cells": [
     [
      [
       {
        "t": "EU decisions 2015/801 and 2020/519; Vietnam Decision 1746; Greece's strategy"
       }
      ]
     ],
     [
      [
       {
        "t": "No longer stored as bans: they are guidance or plans"
       }
      ]
     ]
    ]
   },
   {
    "header": false,
    "cells": [
     [
      [
       {
        "t": "Netherlands; EU Directive 2015/720"
       }
      ]
     ],
     [
      [
       {
        "t": "The no-free-bags rule is a pricing rule, not a sales ban; the 90 and 40 bag caps are stated"
       }
      ]
     ]
    ]
   },
   {
    "header": false,
    "cells": [
     [
      [
       {
        "t": "Delaware HB 212"
       }
      ]
     ],
     [
      [
       {
        "t": "Summary corrected: no plastic film bag counts as reusable"
       }
      ]
     ]
    ]
   },
   {
    "header": false,
    "cells": [
     [
      [
       {
        "t": "New Jersey, Delaware, Austria, New South Wales"
       }
      ]
     ],
     [
      [
       {
        "t": "Ban dates added"
       }
      ]
     ]
    ]
   },
   {
    "header": false,
    "cells": [
     [
      [
       {
        "t": "Wales Act 2023"
       }
      ]
     ],
     [
      [
       {
        "t": "Bag ban marked not yet in force"
       }
      ]
     ]
    ]
   },
   {
    "header": false,
    "cells": [
     [
      [
       {
        "t": "Canada SOR/2022-138"
       }
      ]
     ],
     [
      [
       {
        "t": "Manufacture and import ban dated; export ban (Dec 20, 2025) added"
       }
      ]
     ]
    ]
   },
   {
    "header": false,
    "cells": [
     [
      [
       {
        "t": "Cyprus, Denmark, Washington"
       }
      ]
     ],
     [
      [
       {
        "t": "Charge dates corrected; Cyprus's charge ended when its ban began in 2023"
       }
      ]
     ]
    ]
   },
   {
    "header": false,
    "cells": [
     [
      [
       {
        "t": "Croatia, Türkiye, Zambia"
       }
      ]
     ],
     [
      [
       {
        "t": "Old kuna rate flagged; GEKAP bag fee collected at the till; Zambia's fee is ZMW 400"
       }
      ]
     ]
    ]
   },
   {
    "header": false,
    "cells": [
     [
      [
       {
        "t": "India, Peru, Ecuador"
       }
      ]
     ],
     [
      [
       {
        "t": "Bag limits moved to the 2021 rules; Peru's 2021 bag ban recorded; Ecuador's recycled-content steps added from article 11"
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
    "t": "Links in the tables above point to the law or regulator page for each row. The main texts:"
   }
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
      "t": "California: CalRecycle bag requirements",
      "href": "https://calrecycle.ca.gov/plastics/bagrequirements/"
     },
     {
      "t": " and "
     },
     {
      "t": "PRC 42280",
      "href": "https://codes.findlaw.com/ca/public-resources-code/prc-sect-42280/"
     }
    ]
   ],
   [
    [
     {
      "t": "New York: DEC Bag Waste Reduction Law",
      "href": "https://dec.ny.gov/environmental-protection/recycling-composting/bag-waste-reduction-law"
     },
     {
      "t": " and "
     },
     {
      "t": "Publication 718-B on local paper fees",
      "href": "https://www.tax.ny.gov/pdf/publications/sales/pub718b.pdf"
     }
    ]
   ],
   [
    [
     {
      "t": "New Jersey: P.L. 2020, c. 117",
      "href": "https://pub.njleg.state.nj.us/Bills/2020/PL20/117_.PDF"
     }
    ]
   ],
   [
    [
     {
      "t": "Oregon: SB 551 (2025), enrolled",
      "href": "https://apps.oregonlegislature.gov/liz/2025R1/Downloads/MeasureDocument/SB551/Enrolled"
     }
    ]
   ],
   [
    [
     {
      "t": "Washington: RCW 70A.530.020",
      "href": "https://lawfilesext.leg.wa.gov/Law/RCW/RCW%20%2070A%20TITLE/RCW%20%2070A.530%20%20CHAPTER/RCW%20%2070A.530%20.020.htm"
     },
     {
      "t": " and "
     },
     {
      "t": "ESHB 1293 session law",
      "href": "https://lawfilesext.leg.wa.gov/biennium/2025-26/Pdf/Bills/Session%20Laws/House/1293-S.SL.pdf"
     }
    ]
   ],
   [
    [
     {
      "t": "Colorado: HB21-1162, enrolled",
      "href": "https://content.leg.colorado.gov/sites/default/files/documents/2021A/bills/2021a_1162_enr.pdf"
     }
    ]
   ],
   [
    [
     {
      "t": "Delaware: 2022 enhanced bag ban notice",
      "href": "https://news.delaware.gov/2022/06/02/enhanced-plastic-carryout-bag-ban-in-effect-july-1-2022"
     }
    ]
   ],
   [
    [
     {
      "t": "Maryland: SB 313 (2020) history",
      "href": "https://mgaleg.maryland.gov/mgawebsite/Legislation/Details/sb0313?ys=2020RS"
     },
     {
      "t": " and "
     },
     {
      "t": "Montgomery County bag law",
      "href": "https://montgomerycountymd.gov/bag/retailers.html"
     }
    ]
   ],
   [
    [
     {
      "t": "DC Code 8-102.02",
      "href": "https://code.dccouncil.gov/us/dc/council/code/sections/8-102.02"
     },
     {
      "t": " and "
     },
     {
      "t": "Virginia disposable plastic bag tax",
      "href": "https://www.tax.virginia.gov/disposable-plastic-bag-tax"
     }
    ]
   ],
   [
    [
     {
      "t": "Producer rules: "
     },
     {
      "t": "ORS 459A.866",
      "href": "https://oregon.public.law/statutes/ors_459A.866"
     },
     {
      "t": ", "
     },
     {
      "t": "Colorado HB22-1355",
      "href": "https://content.leg.colorado.gov/sites/default/files/documents/2022A/bills/2022a_1355_enr.pdf"
     },
     {
      "t": ", "
     },
     {
      "t": "Washington E2SSB 5284",
      "href": "https://lawfilesext.leg.wa.gov/biennium/2025-26/Pdf/Bills/Session%20Laws/Senate/5284-S2.SL.pdf"
     },
     {
      "t": ", "
     },
     {
      "t": "Maine 38 MRSA 2146",
      "href": "https://legislature.maine.gov/statutes/38/title38sec2146.html"
     }
    ]
   ],
   [
    [
     {
      "t": "Fee schedules: "
     },
     {
      "t": "Oregon 2027",
      "href": "https://static1.squarespace.com/static/64260ed078c36925b1cf3385/t/6af2364b347c165b292ce9cb/1794258507506/OR-2027FeeSchedule_1126.pdf"
     },
     {
      "t": ", "
     },
     {
      "t": "Colorado 2027",
      "href": "https://static1.squarespace.com/static/64260ed078c36925b1cf3385/t/6af2362fa2d26372d9f732e8/1794258479328/CO-2027DuesSchedule_1126.pdf"
     },
     {
      "t": ", "
     },
     {
      "t": "Washington 2027 early fees",
      "href": "https://static1.squarespace.com/static/64260ed078c36925b1cf3385/t/6af2365ea3b5922eeeb5f74f/1794258526314/WA-2027EarlyFeeSchedule_1126.pdf"
     }
    ]
   ]
  ]
 },
 {
  "k": "p",
  "runs": [
   {
    "t": "EU, UK and Europe",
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
     },
     {
      "t": " and "
     },
     {
      "t": "Directive (EU) 2015/720",
      "href": "http://publications.europa.eu/resource/celex/32015L0720"
     }
    ]
   ],
   [
    [
     {
      "t": "UK charges: "
     },
     {
      "t": "England",
      "href": "https://www.legislation.gov.uk/uksi/2015/776/data.xml"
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
      "href": "https://www.legislation.gov.uk/wsi/2010/2880/data.xml"
     },
     {
      "t": ", "
     },
     {
      "t": "Northern Ireland",
      "href": "https://www.legislation.gov.uk/nisr/2013/4/data.xml"
     },
     {
      "t": "; "
     },
     {
      "t": "Wales Act 2023",
      "href": "https://www.legislation.gov.uk/asc/2023/2/data.xml"
     },
     {
      "t": " and its "
     },
     {
      "t": "commencement order",
      "href": "https://www.legislation.gov.uk/wsi/2023/1149/data.xml"
     }
    ]
   ],
   [
    [
     {
      "t": "UK Plastic Packaging Tax",
      "href": "https://www.gov.uk/guidance/check-if-you-need-to-register-for-plastic-packaging-tax"
     }
    ]
   ],
   [
    [
     {
      "t": "Ireland: plastic bag levy",
      "href": "https://revenue.ie/en/companies-and-charities/plastic-bag-environmental-levy/index.aspx"
     }
    ]
   ],
   [
    [
     {
      "t": "Germany: VerpackDG art. 12",
      "href": "https://www.gesetze-im-internet.de/verpackdg/__12.html"
     },
     {
      "t": " and "
     },
     {
      "t": "single-use plastics fund levies",
      "href": "https://www.gesetze-im-internet.de/ewkfondsv/__2.html"
     }
    ]
   ],
   [
    [
     {
      "t": "Italy: art. 226-bis",
      "href": "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2006-04-03;152~art226bis"
     },
     {
      "t": " and "
     },
     {
      "t": "plastic tax, L. 160/2019",
      "href": "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:2019-12-27;160"
     }
    ]
   ],
   [
    [
     {
      "t": "Spain: RD 293/2018",
      "href": "https://www.boe.es/buscar/act.php?id=BOE-A-2018-6651"
     },
     {
      "t": " and "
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
      "t": "Denmark: bag rules for businesses",
      "href": "https://plastikviden.dk/guides-til-forbrugere/regler/regler-om-baereposer"
     },
     {
      "t": " and "
     },
     {
      "t": "BEK 1146/2025",
      "href": "https://www.retsinformation.dk/eli/lta/2025/1146/pdf"
     }
    ]
   ],
   [
    [
     {
      "t": "Portugal: Lei 82-D/2014",
      "href": "https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/legislacao/diplomas_legislativos/Documents/Lei_82D_2014.pdf"
     },
     {
      "t": ", "
     },
     {
      "t": "Greece: Law 4496/2017 art. 6",
      "href": "https://www.lawspot.gr/nomothesia/n-4496-2017/arthro-6-nomos-4496-2017/"
     },
     {
      "t": ", "
     },
     {
      "t": "Poland: fee rate",
      "href": "https://api.sejm.gov.pl/eli/acts/DU/2019/1639"
     },
     {
      "t": ", "
     },
     {
      "t": "Latvia: Natural Resources Tax Law",
      "href": "https://likumi.lv/ta/id/124707-dabas-resursu-nodokla-likums"
     }
    ]
   ],
   [
    [
     {
      "t": "Austria: AWG 2002 art. 13j",
      "href": "https://www.ris.bka.gv.at/NormDokument.wxe?Abfrage=Bundesnormen&Gesetzesnummer=20002086&Paragraf=13j"
     },
     {
      "t": ", "
     },
     {
      "t": "Malta: S.L. 117.40",
      "href": "https://legislation.mt/eli/sl/117.40/20210120/eng/pdf"
     },
     {
      "t": ", "
     },
     {
      "t": "Croatia: ZGO",
      "href": "https://narodne-novine.nn.hr/clanci/sluzbeni/2021_07_84_1554.html"
     },
     {
      "t": ", "
     },
     {
      "t": "Sweden: SFS 2021:1002",
      "href": "https://data.riksdagen.se/dokument/sfs-2021-1002.text"
     }
    ]
   ],
   [
    [
     {
      "t": "Türkiye: GEKAP Tebliğ 2026/1",
      "href": "https://www.resmigazete.gov.tr/eskiler/2025/12/20251230-6-1.pdf"
     },
     {
      "t": " and "
     },
     {
      "t": "Single-Use Plastics Regulation, Dec 5, 2026",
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
    "t": "Rest of the world",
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
      "t": "India: "
     },
     {
      "t": "G.S.R. 571(E) of 2021",
      "href": "https://faolex.fao.org/docs/pdf/IND225108.pdf"
     },
     {
      "t": " and "
     },
     {
      "t": "G.S.R. 201(E) of 2024",
      "href": "https://moef.gov.in/storage/tender/GSR201(E)-[14032024]-Plastic-Waste-Mangement-Rules-2024.pdf"
     }
    ]
   ],
   [
    [
     {
      "t": "China: "
     },
     {
      "t": "NDRC 2020 No. 80",
      "href": "https://www.gov.cn/zhengce/zhengceku/2020-01/20/content_5470895.htm"
     },
     {
      "t": " and "
     },
     {
      "t": "2021 No. 1298",
      "href": "https://www.gov.cn/zhengce/zhengceku/2021-09/16/content_5637606.htm"
     }
    ]
   ],
   [
    [
     {
      "t": "Japan: "
     },
     {
      "t": "ministerial ordinance",
      "href": "https://laws.e-gov.go.jp/api/1/lawdata/418M60000740001"
     },
     {
      "t": " and "
     },
     {
      "t": "METI and MOE guideline",
      "href": "https://www.env.go.jp/content/900537320.pdf"
     }
    ]
   ],
   [
    [
     {
      "t": "Canada: "
     },
     {
      "t": "SOR/2022-138",
      "href": "https://laws-lois.justice.gc.ca/eng/regulations/SOR-2022-138/FullText.html"
     },
     {
      "t": " and "
     },
     {
      "t": "ECCC status page",
      "href": "https://www.canada.ca/en/environment-climate-change/services/managing-reducing-waste/reduce-plastic-waste/single-use-plastic-overview.html"
     }
    ]
   ],
   [
    [
     {
      "t": "Australia: "
     },
     {
      "t": "NSW EPA bans",
      "href": "https://www.epa.nsw.gov.au/Your-environment/Plastics/About-the-bans"
     },
     {
      "t": ", "
     },
     {
      "t": "NSW Plastics Plan 2.0",
      "href": "https://www.epa.nsw.gov.au/Your-environment/Plastics/plastics-plan-20"
     },
     {
      "t": ", "
     },
     {
      "t": "Victoria EPA",
      "href": "https://www.epa.vic.gov.au/plastic-bags"
     },
     {
      "t": ", "
     },
     {
      "t": "Western Australia regulations",
      "href": "https://faolex.fao.org/docs/pdf/wa212677.pdf"
     },
     {
      "t": ", "
     },
     {
      "t": "ACT regulation",
      "href": "https://www.legislation.act.gov.au/DownloadFile/sl/2023-27/current/PDF/2023-27.PDF"
     },
     {
      "t": ", "
     },
     {
      "t": "Business Queensland",
      "href": "https://www.business.qld.gov.au/industries/manufacturing-retail/retail-wholesale/plastic-bag-ban"
     }
    ]
   ],
   [
    [
     {
      "t": "New Zealand: 2022 regulations",
      "href": "https://faolex.fao.org/docs/pdf/nze208678.pdf"
     }
    ]
   ],
   [
    [
     {
      "t": "Peru: SUNAT bag tax",
      "href": "https://orientacion.sunat.gob.pe/7282-03-monto"
     },
     {
      "t": ", "
     },
     {
      "t": "Chile: Ley 21.100",
      "href": "https://faolex.fao.org/docs/pdf/chi183269.pdf"
     },
     {
      "t": ", "
     },
     {
      "t": "Ecuador: plastics law",
      "href": "https://faolex.fao.org/docs/pdf/ecu200078.pdf"
     }
    ]
   ],
   [
    [
     {
      "t": "Kenya: NEMA bag ban",
      "href": "https://nema.go.ke/ban-on-plastic-carrier-bags/"
     },
     {
      "t": ", "
     },
     {
      "t": "South Africa: GN 317/2021",
      "href": "https://www.gov.za/sites/default/files/gcis_document/202104/44421gon317.pdf"
     }
    ]
   ],
   [
    [
     {
      "t": "Dubai: Resolution 52/2022",
      "href": "https://dlp.dubai.gov.ae/Legislation%20Reference/2022/Executive%20Council%20Resolution%20No.%20%2852%29%20of%202022%20Concerning%20Reduction%20Use%20Bags.html"
     },
     {
      "t": " and "
     },
     {
      "t": "Abu Dhabi announcement",
      "href": "https://www.mediaoffice.abudhabi/en/environment/the-environment-agency-abu-dhabi-announces-ban-on-single-use-plastic-bags-from-june-2022/"
     }
    ]
   ]
  ]
 }
]
};
