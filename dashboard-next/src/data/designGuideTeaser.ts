// AUTO-GENERATED from tmp/design_principles.json by scripts/generate_design_teaser.py. Do not edit by hand.
// The Free teaser: per-lever headline + direction + material/product focus (front face),
// plus the grounded source bills behind the principle (back face -- each opens the bill modal).

export interface TeaserBill {
  state: string;
  billNumber: string;
  billId: number;
}

export interface TeaserExample {
  action: string;
  state: string;
  billNumber: string;
  billId: number;
  quote: string;
}

export interface FeeImpact {
  malus: boolean;
  bonus: boolean;
  setJurisdictions: string[];
  usPending: boolean;
  examples: { jurisdiction: string; amount: string }[];
}

export interface AppliesTo {
  generalLaws: number;
  specific: { label: string; laws: number }[];
}

export interface TeaserLever {
  lever: string;
  name: string;
  headline: string;
  direction: string;
  focus: string[];
  appliesTo?: AppliesTo | null;
  billCount: number;
  states: string[];
  evidence: { state: string; bill: string; quote: string } | null;
  examples: TeaserExample[];
  feeImpact: FeeImpact | null;
  bills: TeaserBill[];
}

export const GUIDE_COVERAGE = {"bills": 304, "states": 39, "levers": 9};

export const TEASER_LEVERS: TeaserLever[] = [
  {
    "lever": "design_for_recycling",
    "name": "Design for Recycling",
    "headline": "Design packaging to be recyclable in available systems",
    "direction": "Design packaging for reuse, recycling, or recovery if recycling impossible.",
    "focus": [
      "Packaging",
      "Electronics",
      "Organics",
      "Batteries",
      "Textiles",
      "Hazardous materials",
      "Biobased"
    ],
    "appliesTo": {
      "generalLaws": 139,
      "specific": [
        {
          "label": "Plastic (rigid or unspecified)",
          "laws": 27
        },
        {
          "label": "Glass",
          "laws": 10
        },
        {
          "label": "Beverage containers",
          "laws": 9
        },
        {
          "label": "Paper and fiber",
          "laws": 8
        },
        {
          "label": "Metal (aluminium, steel)",
          "laws": 7
        },
        {
          "label": "Bottles",
          "laws": 6
        }
      ]
    },
    "billCount": 170,
    "states": [
      "AT",
      "AU",
      "BR",
      "CA",
      "CH",
      "CL",
      "CN",
      "CO",
      "DE",
      "EE",
      "ES",
      "EU",
      "FI",
      "FR",
      "IE",
      "IN",
      "JP",
      "LT",
      "LU",
      "LV",
      "ME",
      "MN",
      "MX",
      "NL",
      "NY",
      "OR",
      "PE",
      "PL",
      "RI",
      "SE",
      "SI",
      "SK",
      "UK",
      "UY",
      "VT",
      "WA"
    ],
    "evidence": {
      "state": "PL",
      "bill": "DU/2019/542",
      "quote": "Design and manufacture packaging to enable reuse and subsequent recycling, or at minimum recycling, or other recovery if recycling is not possible"
    },
    "examples": [
      {
        "action": "Design packaging for reuse, recycling, or recovery if recycling impossible.",
        "state": "PL",
        "billNumber": "DU/2019/542",
        "billId": 108371,
        "quote": "Design and manufacture packaging to enable reuse and subsequent recycling, or at minimum recycling, or other recovery if recycling is not possible"
      },
      {
        "action": "Design packaging for reuse, recycling, or recovery in sequence.",
        "state": "PL",
        "billNumber": "DU/2024/927",
        "billId": 108366,
        "quote": "Design and manufacture packaging to enable: multiple reuse and subsequent recycling; or at minimum recycling if reuse not possible; or other recovery if recycling not possible"
      },
      {
        "action": "Ensure all plastic packaging is reusable or recyclable by 2030.",
        "state": "AT",
        "billNumber": "20008902",
        "billId": 108328,
        "quote": "From 1 January 2030: only place plastic packaging on the market that is either reusable or recyclable"
      }
    ],
    "feeImpact": {
      "malus": true,
      "bonus": true,
      "setJurisdictions": [
        "BR",
        "CL",
        "CN",
        "EE",
        "EU",
        "FR",
        "NL",
        "PL"
      ],
      "usPending": true,
      "examples": []
    },
    "bills": [
      {
        "state": "PL",
        "billNumber": "DU/2019/542",
        "billId": 108371
      },
      {
        "state": "PL",
        "billNumber": "DU/2024/927",
        "billId": 108366
      },
      {
        "state": "AT",
        "billNumber": "20008902",
        "billId": 108328
      },
      {
        "state": "BR",
        "billNumber": "2565302",
        "billId": 111365
      },
      {
        "state": "CA",
        "billNumber": "406_97_pit",
        "billId": 108587
      },
      {
        "state": "CA",
        "billNumber": "SB-303",
        "billId": 733
      },
      {
        "state": "CA",
        "billNumber": "SB-343",
        "billId": 81917
      },
      {
        "state": "CA",
        "billNumber": "SB-54",
        "billId": 865
      },
      {
        "state": "CN",
        "billNumber": "4028abcc61277793016127c954530a34",
        "billId": 108446
      },
      {
        "state": "CN",
        "billNumber": "4028abcc61277793016127e112bb1ff4",
        "billId": 108449
      },
      {
        "state": "CN",
        "billNumber": "4028abcc61277793016128016d2f42e7",
        "billId": 108445
      },
      {
        "state": "CN",
        "billNumber": "ff8080816f135f46016f1d06082912c2",
        "billId": 108441
      },
      {
        "state": "CN",
        "billNumber": "ff80808175265dd40176b843949f3d0c",
        "billId": 108475
      },
      {
        "state": "CN",
        "billNumber": "ff8081817fc0f0f0017fd4fae0a7133e",
        "billId": 108450
      },
      {
        "state": "CN",
        "billNumber": "zhengce/zhengceku/2017-01/03/content_5156043.htm",
        "billId": 108497
      },
      {
        "state": "EE",
        "billNumber": "113032019103",
        "billId": 108418
      },
      {
        "state": "EU",
        "billNumber": "31994L0062",
        "billId": 107262
      },
      {
        "state": "EU",
        "billNumber": "32018L0852",
        "billId": 107472
      },
      {
        "state": "EU",
        "billNumber": "32025R0040",
        "billId": 107258
      },
      {
        "state": "FR",
        "billNumber": "JORFTEXT000043458675",
        "billId": 107815
      },
      {
        "state": "JP",
        "billNumber": "407M50000100061",
        "billId": 107871
      },
      {
        "state": "JP",
        "billNumber": "412AC0000000110",
        "billId": 107855
      },
      {
        "state": "JP",
        "billNumber": "413M60000400079",
        "billId": 107881
      },
      {
        "state": "JP",
        "billNumber": "413M60000400082",
        "billId": 107899
      },
      {
        "state": "JP",
        "billNumber": "413M60000400083",
        "billId": 107897
      },
      {
        "state": "JP",
        "billNumber": "413M60000400085",
        "billId": 107900
      },
      {
        "state": "JP",
        "billNumber": "413M60000400087",
        "billId": 107896
      },
      {
        "state": "JP",
        "billNumber": "413M60000400089",
        "billId": 107898
      },
      {
        "state": "LT",
        "billNumber": "TAIS.161216",
        "billId": 108429
      },
      {
        "state": "NL",
        "billNumber": "BWBR0018139",
        "billId": 108243
      },
      {
        "state": "PL",
        "billNumber": "DU/2018/150",
        "billId": 108372
      },
      {
        "state": "PL",
        "billNumber": "DU/2023/160",
        "billId": 108369
      },
      {
        "state": "SE",
        "billNumber": "sfs-1997-185",
        "billId": 108320
      },
      {
        "state": "SE",
        "billNumber": "sfs-2006-1273",
        "billId": 108309
      },
      {
        "state": "SE",
        "billNumber": "sfs-2014-1073",
        "billId": 108299
      },
      {
        "state": "SE",
        "billNumber": "sfs-2018-1462",
        "billId": 108294
      },
      {
        "state": "UK",
        "billNumber": "uksi/1999/3447",
        "billId": 108137
      },
      {
        "state": "UK",
        "billNumber": "uksi/2020/904",
        "billId": 108143
      },
      {
        "state": "MN",
        "billNumber": "HF-3911",
        "billId": 104216
      },
      {
        "state": "FR",
        "billNumber": "cenv/L541-10-3",
        "billId": 108104
      },
      {
        "state": "JP",
        "billNumber": "413M60000400076",
        "billId": 107885
      },
      {
        "state": "PL",
        "billNumber": "DU/2013/888",
        "billId": 108375
      },
      {
        "state": "PL",
        "billNumber": "DU/2020/1114",
        "billId": 108370
      },
      {
        "state": "PL",
        "billNumber": "DU/2023/1658",
        "billId": 108368
      },
      {
        "state": "JP",
        "billNumber": "413M60000400080",
        "billId": 107903
      },
      {
        "state": "JP",
        "billNumber": "413M60000400088",
        "billId": 107901
      },
      {
        "state": "JP",
        "billNumber": "413M60000400090",
        "billId": 107890
      },
      {
        "state": "JP",
        "billNumber": "413M60000400091",
        "billId": 107888
      },
      {
        "state": "LV",
        "billNumber": "57207",
        "billId": 108421
      },
      {
        "state": "CN",
        "billNumber": "2c909fdd678bf17901678bf737800631",
        "billId": 108442
      },
      {
        "state": "CN",
        "billNumber": "ff80818180e0a4410180f4acf8e12c02",
        "billId": 108472
      },
      {
        "state": "EU",
        "billNumber": "32009D0292",
        "billId": 107529
      },
      {
        "state": "FI",
        "billNumber": "2021/714",
        "billId": 108406
      },
      {
        "state": "JP",
        "billNumber": "413M60000400086",
        "billId": 107902
      },
      {
        "state": "JP",
        "billNumber": "420M60000600001",
        "billId": 107931
      },
      {
        "state": "UY",
        "billNumber": "leyes/19829-2019",
        "billId": 111336
      },
      {
        "state": "FR",
        "billNumber": "JORFTEXT000047483124",
        "billId": 107806
      },
      {
        "state": "NL",
        "billNumber": "BWBR0044197",
        "billId": 108234
      },
      {
        "state": "CH",
        "billNumber": "cc/2000/299",
        "billId": 108340
      },
      {
        "state": "CN",
        "billNumber": "ff808181927f127601936667b5d41015",
        "billId": 108465
      },
      {
        "state": "EU",
        "billNumber": "32023D1060",
        "billId": 107719
      },
      {
        "state": "FR",
        "billNumber": "cenv/L541-10-11",
        "billId": 108092
      },
      {
        "state": "NL",
        "billNumber": "BWBR0037392",
        "billId": 108241
      },
      {
        "state": "UK",
        "billNumber": "uksi/2016/1146",
        "billId": 108123
      },
      {
        "state": "CL",
        "billNumber": "1157019",
        "billId": 108277
      },
      {
        "state": "FR",
        "billNumber": "cenv/L541-10-18",
        "billId": 108106
      },
      {
        "state": "OR",
        "billNumber": "HB-3780",
        "billId": 72412
      },
      {
        "state": "CN",
        "billNumber": "ff808081752b7d430176b1a842ea3f28",
        "billId": 108476
      },
      {
        "state": "ES",
        "billNumber": "BOE-A-2022-5809",
        "billId": 108267
      },
      {
        "state": "FR",
        "billNumber": "cenv/L541-10-17",
        "billId": 108099
      },
      {
        "state": "JP",
        "billNumber": "508M60000740002",
        "billId": 107953
      },
      {
        "state": "PL",
        "billNumber": "DU/2017/2056",
        "billId": 108373
      },
      {
        "state": "SI",
        "billNumber": "2021-01-1053",
        "billId": 108432
      },
      {
        "state": "EU",
        "billNumber": "32025R0351",
        "billId": 107713
      },
      {
        "state": "JP",
        "billNumber": "407AC0000000112",
        "billId": 107693
      },
      {
        "state": "BR",
        "billNumber": "2557024",
        "billId": 111358
      },
      {
        "state": "BR",
        "billNumber": "_ato2023-2026/2023/decreto/D11413.htm",
        "billId": 108334
      },
      {
        "state": "BR",
        "billNumber": "_ato2023-2026/2025/decreto/D12688.htm",
        "billId": 108335
      },
      {
        "state": "CN",
        "billNumber": "4028abcc61277793016127fab8a83b90",
        "billId": 108471
      },
      {
        "state": "CN",
        "billNumber": "ff8081818364d903018407f6c4887544",
        "billId": 108461
      },
      {
        "state": "CN",
        "billNumber": "ff808181927f0931019325530cb6751c",
        "billId": 108464
      },
      {
        "state": "CO",
        "billNumber": "HB-22-1355",
        "billId": 72416
      },
      {
        "state": "CO",
        "billNumber": "HB22-1355",
        "billId": 104215
      },
      {
        "state": "DE",
        "billNumber": "krwg",
        "billId": 108221
      },
      {
        "state": "EU",
        "billNumber": "31999D0042",
        "billId": 107452
      },
      {
        "state": "EU",
        "billNumber": "31999D0823",
        "billId": 107276
      },
      {
        "state": "EU",
        "billNumber": "32001D0524",
        "billId": 107336
      },
      {
        "state": "EU",
        "billNumber": "32004L0012",
        "billId": 107378
      },
      {
        "state": "EU",
        "billNumber": "32021D1752",
        "billId": 107618
      },
      {
        "state": "EU",
        "billNumber": "32022R1616",
        "billId": 107638
      },
      {
        "state": "FI",
        "billNumber": "2021/1029",
        "billId": 108409
      },
      {
        "state": "FR",
        "billNumber": "JORFTEXT000025423069",
        "billId": 108042
      },
      {
        "state": "FR",
        "billNumber": "JORFTEXT000032187830",
        "billId": 108011
      },
      {
        "state": "FR",
        "billNumber": "JORFTEXT000043799891",
        "billId": 107990
      },
      {
        "state": "IE",
        "billNumber": "eli/2014/si/282/made/en",
        "billId": 108324
      },
      {
        "state": "IN",
        "billNumber": "183723",
        "billId": 111390
      },
      {
        "state": "JP",
        "billNumber": "345AC0000000137",
        "billId": 107854
      },
      {
        "state": "LV",
        "billNumber": "124707",
        "billId": 108422
      },
      {
        "state": "LV",
        "billNumber": "221378",
        "billId": 108420
      },
      {
        "state": "MX",
        "billNumber": "LGPGIR",
        "billId": 111332
      },
      {
        "state": "SE",
        "billNumber": "sfs-1998-808",
        "billId": 108318
      },
      {
        "state": "SI",
        "billNumber": "2015-01-1513",
        "billId": 108433
      },
      {
        "state": "SK",
        "billNumber": "2015/373",
        "billId": 108425
      },
      {
        "state": "UK",
        "billNumber": "nisr/2020/285",
        "billId": 108144
      },
      {
        "state": "UK",
        "billNumber": "ssi/2000/451",
        "billId": 108136
      },
      {
        "state": "UK",
        "billNumber": "uksi/2000/3375",
        "billId": 108135
      },
      {
        "state": "UK",
        "billNumber": "uksi/2012/3082",
        "billId": 108126
      },
      {
        "state": "UK",
        "billNumber": "uksi/2023/1244",
        "billId": 108120
      },
      {
        "state": "UK",
        "billNumber": "uksi/2025/1369",
        "billId": 108119
      },
      {
        "state": "UY",
        "billNumber": "decretos/260-2007",
        "billId": 111335
      },
      {
        "state": "UY",
        "billNumber": "leyes/17849-2004",
        "billId": 111334
      },
      {
        "state": "CN",
        "billNumber": "ff8081818d736e08018d786bd28914b5",
        "billId": 108480
      },
      {
        "state": "EE",
        "billNumber": "918053",
        "billId": 108419
      },
      {
        "state": "ME",
        "billNumber": "LD-1541",
        "billId": 79534
      },
      {
        "state": "VT",
        "billNumber": "H-142",
        "billId": 72481
      },
      {
        "state": "EU",
        "billNumber": "32023D2683",
        "billId": 107728
      },
      {
        "state": "ME",
        "billNumber": "LD-1423",
        "billId": 80310
      },
      {
        "state": "EU",
        "billNumber": "32021R0770",
        "billId": 107582
      },
      {
        "state": "BR",
        "billNumber": "_ato2007-2010/2010/lei/l12305.htm",
        "billId": 108332
      },
      {
        "state": "CA",
        "billNumber": "regulation/210391",
        "billId": 108593
      },
      {
        "state": "CN",
        "billNumber": "zhengce/zhengceku/2008-03/28/content_2047.htm",
        "billId": 108499
      },
      {
        "state": "UK",
        "billNumber": "uksi/2017/1221",
        "billId": 108122
      },
      {
        "state": "CA",
        "billNumber": "449_2004_pit",
        "billId": 108588
      },
      {
        "state": "CN",
        "billNumber": "2c909fdd678bf17901678bf8bb110b8b",
        "billId": 108484
      },
      {
        "state": "EU",
        "billNumber": "31999D0652",
        "billId": 107396
      },
      {
        "state": "EU",
        "billNumber": "32003D0082",
        "billId": 107541
      },
      {
        "state": "EU",
        "billNumber": "32019D0665",
        "billId": 107609
      },
      {
        "state": "FR",
        "billNumber": "JORFTEXT000047274648",
        "billId": 107848
      },
      {
        "state": "JP",
        "billNumber": "408M50000500001",
        "billId": 107874
      },
      {
        "state": "SE",
        "billNumber": "sfs-2011-927",
        "billId": 108301
      },
      {
        "state": "UK",
        "billNumber": "uksi/1997/648",
        "billId": 108139
      },
      {
        "state": "UK",
        "billNumber": "uksi/2013/1857",
        "billId": 108125
      },
      {
        "state": "UK",
        "billNumber": "wsi/2011/551",
        "billId": 108196
      },
      {
        "state": "AT",
        "billNumber": "20002086",
        "billId": 108327
      },
      {
        "state": "PE",
        "billNumber": "dl-1278",
        "billId": 111346
      },
      {
        "state": "WA",
        "billNumber": "SB-5284",
        "billId": 104217
      },
      {
        "state": "AU",
        "billNumber": "F2011L02093",
        "billId": 108625
      },
      {
        "state": "CA",
        "billNumber": "AB-1311",
        "billId": 81168
      },
      {
        "state": "CN",
        "billNumber": "ff8081817fd9834101804ef8f5bf71f5",
        "billId": 108473
      },
      {
        "state": "EU",
        "billNumber": "32021D1384",
        "billId": 107619
      },
      {
        "state": "JP",
        "billNumber": "407CO0000000411",
        "billId": 107858
      },
      {
        "state": "NL",
        "billNumber": "BWBR0045640",
        "billId": 108238
      },
      {
        "state": "UK",
        "billNumber": "ssi/2002/147",
        "billId": 108134
      },
      {
        "state": "UK",
        "billNumber": "uksi/1999/1361",
        "billId": 108138
      },
      {
        "state": "UK",
        "billNumber": "uksi/2024/1332",
        "billId": 108115
      },
      {
        "state": "UK",
        "billNumber": "wsi/2002/813",
        "billId": 108132
      },
      {
        "state": "VT",
        "billNumber": "H-915",
        "billId": 1213
      },
      {
        "state": "LU",
        "billNumber": "eli/etat/leg/loi/1994/06/17/n4/jo/fr",
        "billId": 108415
      },
      {
        "state": "PL",
        "billNumber": "DU/2021/1648",
        "billId": 108352
      },
      {
        "state": "BR",
        "billNumber": "2512771",
        "billId": 111359
      },
      {
        "state": "BR",
        "billNumber": "2623849",
        "billId": 111352
      },
      {
        "state": "BR",
        "billNumber": "_ato2019-2022/2022/decreto/D10936.htm",
        "billId": 108333
      },
      {
        "state": "CO",
        "billNumber": "mads:resolucion-1407-de-2018",
        "billId": 111342
      },
      {
        "state": "NY",
        "billNumber": "S-1460",
        "billId": 81668
      },
      {
        "state": "PL",
        "billNumber": "DU/2019/1403",
        "billId": 108356
      },
      {
        "state": "PL",
        "billNumber": "DU/2021/779",
        "billId": 108353
      },
      {
        "state": "PL",
        "billNumber": "DU/2023/1587",
        "billId": 108344
      },
      {
        "state": "UK",
        "billNumber": "ukpga/2021/30",
        "billId": 108114
      },
      {
        "state": "UK",
        "billNumber": "uksi/2002/732",
        "billId": 108133
      },
      {
        "state": "BR",
        "billNumber": "2629580",
        "billId": 111351
      },
      {
        "state": "CA",
        "billNumber": "statute/16r12",
        "billId": 108592
      },
      {
        "state": "CA",
        "billNumber": "AB-1857",
        "billId": 82616
      },
      {
        "state": "OR",
        "billNumber": "SB-582",
        "billId": 72452
      },
      {
        "state": "PL",
        "billNumber": "DU/2018/992",
        "billId": 108361
      },
      {
        "state": "PL",
        "billNumber": "DU/2022/699",
        "billId": 108349
      },
      {
        "state": "UK",
        "billNumber": "ukpga/2003/29",
        "billId": 108183
      },
      {
        "state": "PL",
        "billNumber": "DU/2018/21",
        "billId": 108362
      },
      {
        "state": "UK",
        "billNumber": "ssi/2023/160",
        "billId": 108156
      },
      {
        "state": "RI",
        "billNumber": "HB-6207",
        "billId": 82640
      },
      {
        "state": "RI",
        "billNumber": "SB-996",
        "billId": 79521
      }
    ]
  },
  {
    "lever": "recycled_content",
    "name": "Recycled Content",
    "headline": "Incorporate post-consumer recycled content",
    "direction": "Increase to minimum 30% post-consumer recycled plastic by 2031.",
    "focus": [
      "Packaging",
      "Electronics",
      "Furniture",
      "Hazardous materials",
      "Textiles",
      "Organics",
      "Biobased"
    ],
    "appliesTo": {
      "generalLaws": 25,
      "specific": [
        {
          "label": "Plastic (rigid or unspecified)",
          "laws": 24
        },
        {
          "label": "Bottles",
          "laws": 7
        },
        {
          "label": "Beverage containers",
          "laws": 4
        },
        {
          "label": "Glass",
          "laws": 3
        },
        {
          "label": "Bags",
          "laws": 1
        },
        {
          "label": "Boxes",
          "laws": 1
        }
      ]
    },
    "billCount": 50,
    "states": [
      "AT",
      "BR",
      "CA",
      "CN",
      "CO",
      "DK",
      "ES",
      "EU",
      "FI",
      "FR",
      "IN",
      "JP",
      "LV",
      "ME",
      "MN",
      "NL",
      "OR",
      "PE",
      "PL",
      "SE",
      "SI",
      "UK",
      "VT"
    ],
    "evidence": {
      "state": "ME",
      "bill": "LD-1467",
      "quote": "Beginning January 1, 2031: ensure that the total number of plastic beverage containers sold, offered for sale, or distributed for sale in Maine contain, on average and in the aggregate, at least 30% post-consumer recycled plastic"
    },
    "examples": [
      {
        "action": "Increase to minimum 30% post-consumer recycled plastic by 2031.",
        "state": "ME",
        "billNumber": "LD-1467",
        "billId": 72366,
        "quote": "Beginning January 1, 2031: ensure that the total number of plastic beverage containers sold, offered for sale, or distributed for sale in Maine contain, on average and in the aggregate, at least 30% post-consumer recycled plastic"
      },
      {
        "action": "Incorporate minimum 15% post-consumer recycled PET in bottles.",
        "state": "PE",
        "billNumber": "ley-30884",
        "billId": 111349,
        "quote": "Manufacturers of PET bottles for human consumption beverages, personal hygiene, and similar products must include at least 15% post-consumer recycled PET (PET-PCR) in their production chain, complying with food safety standards, within 3 years of publication."
      },
      {
        "action": "Increase recycled plastic content in single-use bottles to 30% minimum.",
        "state": "AT",
        "billNumber": "20008902",
        "billId": 108328,
        "quote": "From 2030: ensure all single-use plastic beverage bottles (Annex 6 Point 3) contain on average at least 30% recycled plastic content (calculated per calendar year)"
      }
    ],
    "feeImpact": {
      "malus": true,
      "bonus": true,
      "setJurisdictions": [
        "ES",
        "FR",
        "LV",
        "UK"
      ],
      "usPending": true,
      "examples": []
    },
    "bills": [
      {
        "state": "ME",
        "billNumber": "LD-1467",
        "billId": 72366
      },
      {
        "state": "PE",
        "billNumber": "ley-30884",
        "billId": 111349
      },
      {
        "state": "AT",
        "billNumber": "20008902",
        "billId": 108328
      },
      {
        "state": "PL",
        "billNumber": "DU/2024/927",
        "billId": 108366
      },
      {
        "state": "CO",
        "billNumber": "HB-21-1162",
        "billId": 72433
      },
      {
        "state": "PL",
        "billNumber": "DU/2023/1658",
        "billId": 108368
      },
      {
        "state": "BR",
        "billNumber": "_ato2023-2026/2025/decreto/D12688.htm",
        "billId": 108335
      },
      {
        "state": "CA",
        "billNumber": "SB-1013",
        "billId": 851
      },
      {
        "state": "CA",
        "billNumber": "SB-303",
        "billId": 733
      },
      {
        "state": "CA",
        "billNumber": "SB-38",
        "billId": 82353
      },
      {
        "state": "EU",
        "billNumber": "32009D0292",
        "billId": 107529
      },
      {
        "state": "IN",
        "billNumber": "227249",
        "billId": 111387
      },
      {
        "state": "JP",
        "billNumber": "508M60000740002",
        "billId": 107953
      },
      {
        "state": "NL",
        "billNumber": "BWBR0018139",
        "billId": 108243
      },
      {
        "state": "SE",
        "billNumber": "sfs-2018-1462",
        "billId": 108294
      },
      {
        "state": "ES",
        "billNumber": "BOE-A-2022-5809",
        "billId": 108267
      },
      {
        "state": "MN",
        "billNumber": "HF-3911",
        "billId": 104216
      },
      {
        "state": "EU",
        "billNumber": "32025R0040",
        "billId": 107258
      },
      {
        "state": "EU",
        "billNumber": "32025R2269",
        "billId": 107759
      },
      {
        "state": "FR",
        "billNumber": "JORFTEXT000047483124",
        "billId": 107806
      },
      {
        "state": "FR",
        "billNumber": "cenv/L541-10-18",
        "billId": 108106
      },
      {
        "state": "EU",
        "billNumber": "32023D2683",
        "billId": 107728
      },
      {
        "state": "EU",
        "billNumber": "32001D0171",
        "billId": 107357
      },
      {
        "state": "JP",
        "billNumber": "413M60000400088",
        "billId": 107901
      },
      {
        "state": "FI",
        "billNumber": "2011/646",
        "billId": 108405
      },
      {
        "state": "JP",
        "billNumber": "413M60000400079",
        "billId": 107881
      },
      {
        "state": "JP",
        "billNumber": "413M60000400080",
        "billId": 107903
      },
      {
        "state": "JP",
        "billNumber": "413M60000400082",
        "billId": 107899
      },
      {
        "state": "JP",
        "billNumber": "413M60000400085",
        "billId": 107900
      },
      {
        "state": "JP",
        "billNumber": "413M60000400086",
        "billId": 107902
      },
      {
        "state": "JP",
        "billNumber": "413M60000400089",
        "billId": 107898
      },
      {
        "state": "JP",
        "billNumber": "413M60000400090",
        "billId": 107890
      },
      {
        "state": "JP",
        "billNumber": "413M60000400091",
        "billId": 107888
      },
      {
        "state": "FR",
        "billNumber": "cenv/L541-10-3",
        "billId": 108104
      },
      {
        "state": "OR",
        "billNumber": "HB-3780",
        "billId": 72412
      },
      {
        "state": "EU",
        "billNumber": "32022R1616",
        "billId": 107638
      },
      {
        "state": "BR",
        "billNumber": "2565302",
        "billId": 111365
      },
      {
        "state": "EU",
        "billNumber": "32025R0351",
        "billId": 107713
      },
      {
        "state": "JP",
        "billNumber": "413M60000400087",
        "billId": 107896
      },
      {
        "state": "SI",
        "billNumber": "2021-01-1053",
        "billId": 108432
      },
      {
        "state": "FR",
        "billNumber": "JORFTEXT000043458675",
        "billId": 107815
      },
      {
        "state": "ME",
        "billNumber": "LD-1541",
        "billId": 79534
      },
      {
        "state": "VT",
        "billNumber": "H-142",
        "billId": 72481
      },
      {
        "state": "DK",
        "billNumber": "lta/2025/1146",
        "billId": 108399
      },
      {
        "state": "VT",
        "billNumber": "H-915",
        "billId": 1213
      },
      {
        "state": "LV",
        "billNumber": "124707",
        "billId": 108422
      },
      {
        "state": "NL",
        "billNumber": "BWBR0046477",
        "billId": 108260
      },
      {
        "state": "CN",
        "billNumber": "4028abcc61277793016127fab8a83b90",
        "billId": 108471
      },
      {
        "state": "UK",
        "billNumber": "uksi/2025/1369",
        "billId": 108119
      },
      {
        "state": "UK",
        "billNumber": "ssi/2025/189",
        "billId": 108177
      }
    ]
  },
  {
    "lever": "source_reduction",
    "name": "Source Reduction",
    "headline": "Reduce packaging material per unit (lightweight, right-size)",
    "direction": "Design paper carryout bags with basis weight ≤30 pounds to fall outside the bag-fee rule.",
    "focus": [
      "Packaging",
      "Electronics",
      "Organics",
      "Batteries",
      "Textiles",
      "Hazardous materials",
      "Biobased"
    ],
    "appliesTo": {
      "generalLaws": 95,
      "specific": [
        {
          "label": "Plastic (rigid or unspecified)",
          "laws": 23
        },
        {
          "label": "Bags",
          "laws": 11
        },
        {
          "label": "Transport and secondary packaging",
          "laws": 6
        },
        {
          "label": "Paper and fiber",
          "laws": 4
        },
        {
          "label": "Beverage containers",
          "laws": 3
        },
        {
          "label": "Bottles",
          "laws": 3
        }
      ]
    },
    "billCount": 132,
    "states": [
      "AT",
      "AU",
      "BR",
      "CA",
      "CH",
      "CL",
      "CN",
      "CO",
      "DE",
      "DK",
      "EE",
      "ES",
      "EU",
      "FI",
      "FR",
      "IN",
      "JP",
      "LT",
      "LU",
      "LV",
      "ME",
      "MN",
      "MX",
      "NL",
      "OR",
      "PE",
      "PL",
      "SE",
      "SI",
      "UK",
      "UY",
      "WA"
    ],
    "evidence": {
      "state": "CO",
      "bill": "HB-21-1162",
      "quote": "Bags with paper basis weight of 30 pounds or less are excluded from the definition of 'carryout bag'"
    },
    "examples": [
      {
        "action": "Design paper carryout bags with basis weight ≤30 pounds to fall outside the bag-fee rule.",
        "state": "CO",
        "billNumber": "HB-21-1162",
        "billId": 72433,
        "quote": "Bags with paper basis weight of 30 pounds or less are excluded from the definition of 'carryout bag'"
      },
      {
        "action": "Achieve source reduction targets for covered plastic packaging.",
        "state": "CA",
        "billNumber": "SB-303",
        "billId": 733,
        "quote": "Achieve source reduction targets for covered plastic packaging"
      },
      {
        "action": "Reduce excessive packaging; comply with national mandatory standards.",
        "state": "CN",
        "billNumber": "4028abcc61277793016127c954530a34",
        "billId": 108446,
        "quote": "Prohibit excessive packaging that violates national mandatory standards"
      }
    ],
    "feeImpact": {
      "malus": true,
      "bonus": true,
      "setJurisdictions": [
        "AU",
        "CH",
        "CL",
        "DK",
        "EE",
        "ES",
        "EU",
        "FR",
        "PL",
        "UK"
      ],
      "usPending": true,
      "examples": [
        {
          "jurisdiction": "ES",
          "amount": "0.45 eur/kg non recycled"
        }
      ]
    },
    "bills": [
      {
        "state": "CO",
        "billNumber": "HB-21-1162",
        "billId": 72433
      },
      {
        "state": "CA",
        "billNumber": "SB-303",
        "billId": 733
      },
      {
        "state": "CN",
        "billNumber": "4028abcc61277793016127c954530a34",
        "billId": 108446
      },
      {
        "state": "CN",
        "billNumber": "4028abcc61277793016127e112bb1ff4",
        "billId": 108449
      },
      {
        "state": "CN",
        "billNumber": "ff80818180e0a4410180f4acf8e12c02",
        "billId": 108472
      },
      {
        "state": "CN",
        "billNumber": "ff8081818d736e08018d786bd28914b5",
        "billId": 108480
      },
      {
        "state": "EE",
        "billNumber": "113032019103",
        "billId": 108418
      },
      {
        "state": "EU",
        "billNumber": "32021R1929",
        "billId": 107621
      },
      {
        "state": "EU",
        "billNumber": "32025R0040",
        "billId": 107258
      },
      {
        "state": "FI",
        "billNumber": "2011/646",
        "billId": 108405
      },
      {
        "state": "FI",
        "billNumber": "2021/714",
        "billId": 108406
      },
      {
        "state": "FR",
        "billNumber": "JORFTEXT000043458675",
        "billId": 107815
      },
      {
        "state": "FR",
        "billNumber": "cenv/L541-10-11",
        "billId": 108092
      },
      {
        "state": "JP",
        "billNumber": "407AC0000000112",
        "billId": 107693
      },
      {
        "state": "JP",
        "billNumber": "504M60007FFE001",
        "billId": 107937
      },
      {
        "state": "LT",
        "billNumber": "TAIS.161216",
        "billId": 108429
      },
      {
        "state": "NL",
        "billNumber": "BWBR0018139",
        "billId": 108243
      },
      {
        "state": "PL",
        "billNumber": "DU/2019/542",
        "billId": 108371
      },
      {
        "state": "PL",
        "billNumber": "DU/2023/160",
        "billId": 108369
      },
      {
        "state": "PL",
        "billNumber": "DU/2024/927",
        "billId": 108366
      },
      {
        "state": "SE",
        "billNumber": "sfs-2018-1462",
        "billId": 108294
      },
      {
        "state": "UY",
        "billNumber": "leyes/19829-2019",
        "billId": 111336
      },
      {
        "state": "FR",
        "billNumber": "cenv/L541-10-18",
        "billId": 108106
      },
      {
        "state": "ME",
        "billNumber": "LD-1541",
        "billId": 79534
      },
      {
        "state": "MN",
        "billNumber": "HF-3911",
        "billId": 104216
      },
      {
        "state": "CN",
        "billNumber": "2c909fdd678bf17901678bf737800631",
        "billId": 108442
      },
      {
        "state": "ES",
        "billNumber": "BOE-A-2022-5809",
        "billId": 108267
      },
      {
        "state": "JP",
        "billNumber": "413M60000400065",
        "billId": 107909
      },
      {
        "state": "CN",
        "billNumber": "4028abcc61277793016128016d2f42e7",
        "billId": 108445
      },
      {
        "state": "CN",
        "billNumber": "ff808081752b7d430176b1a842ea3f28",
        "billId": 108476
      },
      {
        "state": "CN",
        "billNumber": "zhengce/zhengceku/2017-01/03/content_5156043.htm",
        "billId": 108497
      },
      {
        "state": "EU",
        "billNumber": "32004L0012",
        "billId": 107378
      },
      {
        "state": "EU",
        "billNumber": "32018L0852",
        "billId": 107472
      },
      {
        "state": "FR",
        "billNumber": "cenv/L541-10-17",
        "billId": 108099
      },
      {
        "state": "JP",
        "billNumber": "413M60000400068",
        "billId": 107910
      },
      {
        "state": "JP",
        "billNumber": "413M60000400070",
        "billId": 107886
      },
      {
        "state": "JP",
        "billNumber": "413M60000400072",
        "billId": 107882
      },
      {
        "state": "JP",
        "billNumber": "413M60000400073",
        "billId": 107880
      },
      {
        "state": "PL",
        "billNumber": "DU/2013/888",
        "billId": 108375
      },
      {
        "state": "PL",
        "billNumber": "DU/2018/150",
        "billId": 108372
      },
      {
        "state": "PL",
        "billNumber": "DU/2020/1114",
        "billId": 108370
      },
      {
        "state": "PL",
        "billNumber": "DU/2023/1658",
        "billId": 108368
      },
      {
        "state": "SE",
        "billNumber": "sfs-1997-185",
        "billId": 108320
      },
      {
        "state": "AT",
        "billNumber": "20008902",
        "billId": 108328
      },
      {
        "state": "NL",
        "billNumber": "BWBR0037392",
        "billId": 108241
      },
      {
        "state": "CN",
        "billNumber": "ff8080816f135f46016f1d06082912c2",
        "billId": 108441
      },
      {
        "state": "CN",
        "billNumber": "ff8081818364d903018407f6c4887544",
        "billId": 108461
      },
      {
        "state": "CN",
        "billNumber": "ff808181927f127601936667b5d41015",
        "billId": 108465
      },
      {
        "state": "DE",
        "billNumber": "krwg",
        "billId": 108221
      },
      {
        "state": "EU",
        "billNumber": "31994L0062",
        "billId": 107262
      },
      {
        "state": "IN",
        "billNumber": "183721",
        "billId": 111386
      },
      {
        "state": "JP",
        "billNumber": "413M60000400063",
        "billId": 107906
      },
      {
        "state": "JP",
        "billNumber": "413M60000400064",
        "billId": 107912
      },
      {
        "state": "JP",
        "billNumber": "413M60000400066",
        "billId": 107911
      },
      {
        "state": "JP",
        "billNumber": "413M60000400067",
        "billId": 107905
      },
      {
        "state": "JP",
        "billNumber": "413M60000400069",
        "billId": 107907
      },
      {
        "state": "JP",
        "billNumber": "413M60000400074",
        "billId": 107887
      },
      {
        "state": "JP",
        "billNumber": "413M60000400075",
        "billId": 107883
      },
      {
        "state": "JP",
        "billNumber": "418M60000740001",
        "billId": 107928
      },
      {
        "state": "SE",
        "billNumber": "sfs-1998-808",
        "billId": 108318
      },
      {
        "state": "EU",
        "billNumber": "32015L0720",
        "billId": 107334
      },
      {
        "state": "EU",
        "billNumber": "32020R2151",
        "billId": 107601
      },
      {
        "state": "IN",
        "billNumber": "227249",
        "billId": 111387
      },
      {
        "state": "EE",
        "billNumber": "918053",
        "billId": 108419
      },
      {
        "state": "FR",
        "billNumber": "cenv/L541-10-3",
        "billId": 108104
      },
      {
        "state": "FR",
        "billNumber": "JORFTEXT000047483124",
        "billId": 107806
      },
      {
        "state": "JP",
        "billNumber": "413M60000400071",
        "billId": 107878
      },
      {
        "state": "SE",
        "billNumber": "sfs-2014-1073",
        "billId": 108299
      },
      {
        "state": "JP",
        "billNumber": "413M60000740001",
        "billId": 107916
      },
      {
        "state": "EU",
        "billNumber": "32023D2683",
        "billId": 107728
      },
      {
        "state": "AT",
        "billNumber": "20002086",
        "billId": 108327
      },
      {
        "state": "BR",
        "billNumber": "_ato2007-2010/2010/lei/l12305.htm",
        "billId": 108332
      },
      {
        "state": "CA",
        "billNumber": "SB-54",
        "billId": 865
      },
      {
        "state": "CN",
        "billNumber": "ff808181927f0931019325530cb6751c",
        "billId": 108464
      },
      {
        "state": "CN",
        "billNumber": "zhengce/content/2017-01/03/content_5156043.htm",
        "billId": 108496
      },
      {
        "state": "CN",
        "billNumber": "zhengce/zhengceku/2008-03/28/content_2047.htm",
        "billId": 108499
      },
      {
        "state": "CN",
        "billNumber": "zhengce/zhengceku/2021-02/22/content_5588274.htm",
        "billId": 108498
      },
      {
        "state": "JP",
        "billNumber": "413M60000400062",
        "billId": 107908
      },
      {
        "state": "JP",
        "billNumber": "504CO0000000025",
        "billId": 107865
      },
      {
        "state": "LT",
        "billNumber": "TAIS.59267",
        "billId": 108428
      },
      {
        "state": "LU",
        "billNumber": "eli/etat/leg/loi/1994/06/17/n4/jo/fr",
        "billId": 108415
      },
      {
        "state": "LU",
        "billNumber": "eli/etat/leg/loi/2017/03/21/a330/jo/fr",
        "billId": 108412
      },
      {
        "state": "LV",
        "billNumber": "57207",
        "billId": 108421
      },
      {
        "state": "JP",
        "billNumber": "408M50000500001",
        "billId": 107874
      },
      {
        "state": "CH",
        "billNumber": "cc/2001/359",
        "billId": 108341
      },
      {
        "state": "DE",
        "billNumber": "ewkfondsv",
        "billId": 108231
      },
      {
        "state": "EU",
        "billNumber": "32018D0896",
        "billId": 107574
      },
      {
        "state": "EU",
        "billNumber": "32022D0162",
        "billId": 107613
      },
      {
        "state": "CL",
        "billNumber": "1157019",
        "billId": 108277
      },
      {
        "state": "MX",
        "billNumber": "LGPGIR",
        "billId": 111332
      },
      {
        "state": "CN",
        "billNumber": "2c909fdd678bf17901678bf8bb110b8b",
        "billId": 108484
      },
      {
        "state": "DK",
        "billNumber": "lta/2025/1146",
        "billId": 108399
      },
      {
        "state": "SI",
        "billNumber": "2015-01-1513",
        "billId": 108433
      },
      {
        "state": "UY",
        "billNumber": "leyes/17849-2004",
        "billId": 111334
      },
      {
        "state": "CN",
        "billNumber": "4028abcc61277793016127d5c1e814c1",
        "billId": 108477
      },
      {
        "state": "CA",
        "billNumber": "statute/16r12",
        "billId": 108592
      },
      {
        "state": "CO",
        "billNumber": "HB-22-1355",
        "billId": 72416
      },
      {
        "state": "EU",
        "billNumber": "31999D0042",
        "billId": 107452
      },
      {
        "state": "JP",
        "billNumber": "345AC0000000137",
        "billId": 107854
      },
      {
        "state": "JP",
        "billNumber": "407CO0000000411",
        "billId": 107858
      },
      {
        "state": "JP",
        "billNumber": "418M60000740002",
        "billId": 107929
      },
      {
        "state": "UK",
        "billNumber": "nisr/2020/285",
        "billId": 108144
      },
      {
        "state": "EU",
        "billNumber": "32013L0002",
        "billId": 107308
      },
      {
        "state": "CL",
        "billNumber": "1090894",
        "billId": 108275
      },
      {
        "state": "DK",
        "billNumber": "lta/2025/882",
        "billId": 108400
      },
      {
        "state": "FR",
        "billNumber": "JORFTEXT000032847905",
        "billId": 107814
      },
      {
        "state": "UK",
        "billNumber": "nisr/2023/25",
        "billId": 108158
      },
      {
        "state": "UK",
        "billNumber": "asp/2024/13",
        "billId": 108140
      },
      {
        "state": "PL",
        "billNumber": "DU/2021/2151",
        "billId": 108350
      },
      {
        "state": "BR",
        "billNumber": "_ato2023-2026/2025/decreto/D12688.htm",
        "billId": 108335
      },
      {
        "state": "CA",
        "billNumber": "449_2004_pit",
        "billId": 108588
      },
      {
        "state": "EU",
        "billNumber": "32008L0098",
        "billId": 107264
      },
      {
        "state": "JP",
        "billNumber": "407M50000100061",
        "billId": 107871
      },
      {
        "state": "UK",
        "billNumber": "ssi/2025/10",
        "billId": 108142
      },
      {
        "state": "PE",
        "billNumber": "dl-1278",
        "billId": 111346
      },
      {
        "state": "EU",
        "billNumber": "32025L1892",
        "billId": 107686
      },
      {
        "state": "LV",
        "billNumber": "221378",
        "billId": 108420
      },
      {
        "state": "PL",
        "billNumber": "DU/2021/779",
        "billId": 108353
      },
      {
        "state": "BR",
        "billNumber": "2512771",
        "billId": 111359
      },
      {
        "state": "CA",
        "billNumber": "AB-1857",
        "billId": 82616
      },
      {
        "state": "CA",
        "billNumber": "AB-1311",
        "billId": 81168
      },
      {
        "state": "PL",
        "billNumber": "DU/2019/1403",
        "billId": 108356
      },
      {
        "state": "EU",
        "billNumber": "32017D1508",
        "billId": 107278
      },
      {
        "state": "NL",
        "billNumber": "BWBR0045640",
        "billId": 108238
      },
      {
        "state": "OR",
        "billNumber": "HB-3780",
        "billId": 72412
      },
      {
        "state": "UK",
        "billNumber": "uksi/2024/1332",
        "billId": 108115
      },
      {
        "state": "WA",
        "billNumber": "SB-5284",
        "billId": 104217
      },
      {
        "state": "EU",
        "billNumber": "31999D0652",
        "billId": 107396
      },
      {
        "state": "PL",
        "billNumber": "DU/2022/699",
        "billId": 108349
      },
      {
        "state": "OR",
        "billNumber": "SB-582",
        "billId": 72452
      },
      {
        "state": "AU",
        "billNumber": "act-2011-031",
        "billId": 108640
      },
      {
        "state": "CN",
        "billNumber": "ff80818194a5cf290194da1c80c547bb",
        "billId": 108481
      }
    ]
  },
  {
    "lever": "reuse_refill",
    "name": "Reuse & Refill",
    "headline": "Shift to reusable / refillable formats",
    "direction": "Replace single-use bags with reusable or alternative bag designs.",
    "focus": [
      "Packaging",
      "Electronics",
      "Organics",
      "Hazardous materials",
      "Textiles",
      "Batteries",
      "Biobased"
    ],
    "appliesTo": {
      "generalLaws": 50,
      "specific": [
        {
          "label": "Plastic (rigid or unspecified)",
          "laws": 9
        },
        {
          "label": "Beverage containers",
          "laws": 8
        },
        {
          "label": "Bottles",
          "laws": 8
        },
        {
          "label": "Glass",
          "laws": 6
        },
        {
          "label": "Bags",
          "laws": 5
        },
        {
          "label": "Metal (aluminium, steel)",
          "laws": 4
        }
      ]
    },
    "billCount": 71,
    "states": [
      "AT",
      "AU",
      "BR",
      "CA",
      "CH",
      "CL",
      "CN",
      "CO",
      "DE",
      "DK",
      "EE",
      "ES",
      "EU",
      "FI",
      "FR",
      "IE",
      "JP",
      "LT",
      "ME",
      "MN",
      "MX",
      "NL",
      "PE",
      "PL",
      "SE",
      "UK",
      "UY",
      "WA"
    ],
    "evidence": {
      "state": "PE",
      "bill": "ley-30884",
      "quote": "Supermarkets, self-service stores, warehouses, and general commercial establishments must progressively replace non-reusable polymeric bags with reusable bags or alternatives within 36 months of the law's entry into force."
    },
    "examples": [
      {
        "action": "Replace single-use bags with reusable or alternative bag designs.",
        "state": "PE",
        "billNumber": "ley-30884",
        "billId": 111349,
        "quote": "Supermarkets, self-service stores, warehouses, and general commercial establishments must progressively replace non-reusable polymeric bags with reusable bags or alternatives within 36 months of the law's entry into force."
      },
      {
        "action": "Design reusable carryout bags that meet the durability and capacity specs to avoid the fee.",
        "state": "CO",
        "billNumber": "HB-21-1162",
        "billId": 72433,
        "quote": "Reusable carryout bags (designed/manufactured for at least 125 uses, carry at least 22 lbs over 175 feet, stitched handles, made of cloth/fiber/fabric or recycled material such as PET) are excluded from 'single-use plastic carryout bag' definition"
      },
      {
        "action": "Design containers for refill or ensure refillable alternatives available.",
        "state": "CA",
        "billNumber": "406_97_pit",
        "billId": 108587,
        "quote": "Only offer for sale or sell beverages in containers that can be refilled or recycled"
      }
    ],
    "feeImpact": {
      "malus": false,
      "bonus": true,
      "setJurisdictions": [
        "EU",
        "FI",
        "FR",
        "NL",
        "PL",
        "UK"
      ],
      "usPending": true,
      "examples": []
    },
    "bills": [
      {
        "state": "PE",
        "billNumber": "ley-30884",
        "billId": 111349
      },
      {
        "state": "CO",
        "billNumber": "HB-21-1162",
        "billId": 72433
      },
      {
        "state": "CA",
        "billNumber": "406_97_pit",
        "billId": 108587
      },
      {
        "state": "CA",
        "billNumber": "AB-962",
        "billId": 79926
      },
      {
        "state": "EU",
        "billNumber": "32026D0429",
        "billId": 107775
      },
      {
        "state": "FR",
        "billNumber": "JORFTEXT000053625694",
        "billId": 107832
      },
      {
        "state": "IE",
        "billNumber": "eli/2014/si/282/made/en",
        "billId": 108324
      },
      {
        "state": "CL",
        "billNumber": "1157019",
        "billId": 108277
      },
      {
        "state": "JP",
        "billNumber": "418M60000740001",
        "billId": 107928
      },
      {
        "state": "FR",
        "billNumber": "cenv/L541-10-3",
        "billId": 108104
      },
      {
        "state": "MN",
        "billNumber": "HF-3911",
        "billId": 104216
      },
      {
        "state": "AT",
        "billNumber": "20008902",
        "billId": 108328
      },
      {
        "state": "EU",
        "billNumber": "32025R0040",
        "billId": 107258
      },
      {
        "state": "FR",
        "billNumber": "JORFTEXT000043458675",
        "billId": 107815
      },
      {
        "state": "EU",
        "billNumber": "32018L0852",
        "billId": 107472
      },
      {
        "state": "PL",
        "billNumber": "DU/2024/927",
        "billId": 108366
      },
      {
        "state": "SE",
        "billNumber": "sfs-2014-1073",
        "billId": 108299
      },
      {
        "state": "UK",
        "billNumber": "uksi/1999/3447",
        "billId": 108137
      },
      {
        "state": "NL",
        "billNumber": "BWBR0044197",
        "billId": 108234
      },
      {
        "state": "BR",
        "billNumber": "_ato2023-2026/2025/decreto/D12688.htm",
        "billId": 108335
      },
      {
        "state": "CH",
        "billNumber": "cc/2000/299",
        "billId": 108340
      },
      {
        "state": "FR",
        "billNumber": "cenv/L541-10-17",
        "billId": 108099
      },
      {
        "state": "PL",
        "billNumber": "DU/2023/1852",
        "billId": 108367
      },
      {
        "state": "PL",
        "billNumber": "DU/2024/1911",
        "billId": 108365
      },
      {
        "state": "SE",
        "billNumber": "sfs-2006-1273",
        "billId": 108309
      },
      {
        "state": "DK",
        "billNumber": "lta/2025/1146",
        "billId": 108399
      },
      {
        "state": "FR",
        "billNumber": "cenv/L541-10-18",
        "billId": 108106
      },
      {
        "state": "PL",
        "billNumber": "DU/2013/888",
        "billId": 108375
      },
      {
        "state": "SE",
        "billNumber": "sfs-1997-185",
        "billId": 108320
      },
      {
        "state": "FI",
        "billNumber": "2021/1029",
        "billId": 108409
      },
      {
        "state": "ES",
        "billNumber": "BOE-A-2022-5809",
        "billId": 108267
      },
      {
        "state": "AT",
        "billNumber": "20002086",
        "billId": 108327
      },
      {
        "state": "CN",
        "billNumber": "ff80818180e0a4410180f4acf8e12c02",
        "billId": 108472
      },
      {
        "state": "CN",
        "billNumber": "ff808181927f0931019325530cb6751c",
        "billId": 108464
      },
      {
        "state": "EE",
        "billNumber": "113032019103",
        "billId": 108418
      },
      {
        "state": "EU",
        "billNumber": "32001D0524",
        "billId": 107336
      },
      {
        "state": "EU",
        "billNumber": "32019D0665",
        "billId": 107609
      },
      {
        "state": "FR",
        "billNumber": "cenv/L541-10-11",
        "billId": 108092
      },
      {
        "state": "JP",
        "billNumber": "407AC0000000112",
        "billId": 107693
      },
      {
        "state": "NL",
        "billNumber": "BWBR0046477",
        "billId": 108260
      },
      {
        "state": "UK",
        "billNumber": "nisr/2023/106",
        "billId": 108157
      },
      {
        "state": "UK",
        "billNumber": "ssi/2020/154",
        "billId": 108182
      },
      {
        "state": "UY",
        "billNumber": "leyes/19829-2019",
        "billId": 111336
      },
      {
        "state": "EU",
        "billNumber": "32005D0270",
        "billId": 107391
      },
      {
        "state": "UK",
        "billNumber": "uksi/2024/1332",
        "billId": 108115
      },
      {
        "state": "EU",
        "billNumber": "31994L0062",
        "billId": 107262
      },
      {
        "state": "UY",
        "billNumber": "leyes/17849-2004",
        "billId": 111334
      },
      {
        "state": "DK",
        "billNumber": "lta/2025/882",
        "billId": 108400
      },
      {
        "state": "EU",
        "billNumber": "31999D0042",
        "billId": 107452
      },
      {
        "state": "MX",
        "billNumber": "LGPGIR",
        "billId": 111332
      },
      {
        "state": "UK",
        "billNumber": "nisr/2020/285",
        "billId": 108144
      },
      {
        "state": "ME",
        "billNumber": "LD-1909",
        "billId": 83470
      },
      {
        "state": "BR",
        "billNumber": "_ato2007-2010/2010/lei/l12305.htm",
        "billId": 108332
      },
      {
        "state": "DE",
        "billNumber": "krwg",
        "billId": 108221
      },
      {
        "state": "LT",
        "billNumber": "TAIS.161216",
        "billId": 108429
      },
      {
        "state": "NL",
        "billNumber": "BWBR0045640",
        "billId": 108238
      },
      {
        "state": "EU",
        "billNumber": "31999D0823",
        "billId": 107276
      },
      {
        "state": "UK",
        "billNumber": "nisr/2023/25",
        "billId": 108158
      },
      {
        "state": "EU",
        "billNumber": "32015L0720",
        "billId": 107334
      },
      {
        "state": "BR",
        "billNumber": "2512771",
        "billId": 111359
      },
      {
        "state": "EU",
        "billNumber": "32013L0002",
        "billId": 107308
      },
      {
        "state": "PL",
        "billNumber": "DU/2023/160",
        "billId": 108369
      },
      {
        "state": "FR",
        "billNumber": "cenv/L541-10-27",
        "billId": 108113
      },
      {
        "state": "UK",
        "billNumber": "asp/2024/13",
        "billId": 108140
      },
      {
        "state": "FR",
        "billNumber": "JORFTEXT000047274648",
        "billId": 107848
      },
      {
        "state": "WA",
        "billNumber": "SB-5284",
        "billId": 104217
      },
      {
        "state": "EU",
        "billNumber": "32023R0595",
        "billId": 107683
      },
      {
        "state": "AU",
        "billNumber": "act-2011-031",
        "billId": 108640
      },
      {
        "state": "PL",
        "billNumber": "DU/2021/779",
        "billId": 108353
      },
      {
        "state": "UK",
        "billNumber": "ssi/2023/160",
        "billId": 108156
      },
      {
        "state": "PL",
        "billNumber": "DU/2022/699",
        "billId": 108349
      }
    ]
  },
  {
    "lever": "toxics_elimination",
    "name": "Toxics Elimination",
    "headline": "Eliminate restricted substances (PFAS, heavy metals, etc.)",
    "direction": "Ensure heavy metals (Pb, Cd, Hg, Cr VI) combined concentration does not exceed 100 ppm by weight.",
    "focus": [
      "Packaging",
      "Electronics",
      "Organics",
      "Hazardous materials",
      "Batteries",
      "Textiles",
      "Biobased"
    ],
    "appliesTo": {
      "generalLaws": 45,
      "specific": [
        {
          "label": "Glass",
          "laws": 7
        },
        {
          "label": "Plastic (rigid or unspecified)",
          "laws": 7
        },
        {
          "label": "Bags",
          "laws": 1
        },
        {
          "label": "Metal (aluminium, steel)",
          "laws": 1
        },
        {
          "label": "Transport and secondary packaging",
          "laws": 1
        }
      ]
    },
    "billCount": 53,
    "states": [
      "AT",
      "BR",
      "CN",
      "DK",
      "EE",
      "EU",
      "FI",
      "FR",
      "IN",
      "JP",
      "LT",
      "LU",
      "LV",
      "ME",
      "MN",
      "NL",
      "OR",
      "PL",
      "SE",
      "SI",
      "VT"
    ],
    "evidence": {
      "state": "LV",
      "bill": "57207",
      "quote": "Heavy metals (lead, cadmium, mercury, chromium VI) combined concentration in packaging must not exceed 100 ppm by weight (Article 7)"
    },
    "examples": [
      {
        "action": "Ensure heavy metals (Pb, Cd, Hg, Cr VI) combined concentration does not exceed 100 ppm by weight.",
        "state": "LV",
        "billNumber": "57207",
        "billId": 108421,
        "quote": "Heavy metals (lead, cadmium, mercury, chromium VI) combined concentration in packaging must not exceed 100 ppm by weight (Article 7)"
      },
      {
        "action": "Ensure heavy metals (Pb, Cd, Hg, Cr6+) do not exceed 100 ppm.",
        "state": "NL",
        "billNumber": "BWBR0018139",
        "billId": 108243,
        "quote": "Ensure total concentration of lead, cadmium, mercury, hexavalent chromium or their compounds in packaging or packaging component does not exceed 100 ppm by weight (Article 14(1))"
      },
      {
        "action": "Ensure lead, cadmium, mercury, hexavalent chromium total ≤100 mg/kg.",
        "state": "PL",
        "billNumber": "DU/2019/542",
        "billId": 108371,
        "quote": "Ensure maximum sum of lead, cadmium, mercury and hexavalent chromium in packaging does not exceed 100 mg/kg"
      }
    ],
    "feeImpact": {
      "malus": true,
      "bonus": true,
      "setJurisdictions": [
        "FR",
        "NL"
      ],
      "usPending": true,
      "examples": []
    },
    "bills": [
      {
        "state": "LV",
        "billNumber": "57207",
        "billId": 108421
      },
      {
        "state": "NL",
        "billNumber": "BWBR0018139",
        "billId": 108243
      },
      {
        "state": "PL",
        "billNumber": "DU/2019/542",
        "billId": 108371
      },
      {
        "state": "PL",
        "billNumber": "DU/2024/927",
        "billId": 108366
      },
      {
        "state": "AT",
        "billNumber": "20008902",
        "billId": 108328
      },
      {
        "state": "CN",
        "billNumber": "2c909fdd678bf17901678bf737800631",
        "billId": 108442
      },
      {
        "state": "CN",
        "billNumber": "4028abcc61277793016127e112bb1ff4",
        "billId": 108449
      },
      {
        "state": "CN",
        "billNumber": "ff8081817fc0f0f0017fd4fae0a7133e",
        "billId": 108450
      },
      {
        "state": "DK",
        "billNumber": "lta/2025/1146",
        "billId": 108399
      },
      {
        "state": "EE",
        "billNumber": "113032019103",
        "billId": 108418
      },
      {
        "state": "EU",
        "billNumber": "31994L0062",
        "billId": 107262
      },
      {
        "state": "EU",
        "billNumber": "32001D0171",
        "billId": 107357
      },
      {
        "state": "EU",
        "billNumber": "32009D0292",
        "billId": 107529
      },
      {
        "state": "EU",
        "billNumber": "32022R1616",
        "billId": 107638
      },
      {
        "state": "EU",
        "billNumber": "32025R0351",
        "billId": 107713
      },
      {
        "state": "FI",
        "billNumber": "2021/1029",
        "billId": 108409
      },
      {
        "state": "LU",
        "billNumber": "eli/etat/leg/loi/2017/03/21/a330/jo/fr",
        "billId": 108412
      },
      {
        "state": "PL",
        "billNumber": "DU/2013/888",
        "billId": 108375
      },
      {
        "state": "PL",
        "billNumber": "DU/2018/150",
        "billId": 108372
      },
      {
        "state": "PL",
        "billNumber": "DU/2020/1114",
        "billId": 108370
      },
      {
        "state": "PL",
        "billNumber": "DU/2023/160",
        "billId": 108369
      },
      {
        "state": "PL",
        "billNumber": "DU/2023/1658",
        "billId": 108368
      },
      {
        "state": "SE",
        "billNumber": "sfs-1998-808",
        "billId": 108318
      },
      {
        "state": "SE",
        "billNumber": "sfs-2018-1462",
        "billId": 108294
      },
      {
        "state": "SI",
        "billNumber": "2021-01-1053",
        "billId": 108432
      },
      {
        "state": "MN",
        "billNumber": "HF-3911",
        "billId": 104216
      },
      {
        "state": "EU",
        "billNumber": "32006D0340",
        "billId": 107473
      },
      {
        "state": "CN",
        "billNumber": "ff80808175265dd40176b843949f3d0c",
        "billId": 108475
      },
      {
        "state": "EU",
        "billNumber": "32025R0040",
        "billId": 107258
      },
      {
        "state": "FR",
        "billNumber": "JORFTEXT000047483124",
        "billId": 107806
      },
      {
        "state": "NL",
        "billNumber": "BWBR0044197",
        "billId": 108234
      },
      {
        "state": "IN",
        "billNumber": "183721",
        "billId": 111386
      },
      {
        "state": "LT",
        "billNumber": "TAIS.161216",
        "billId": 108429
      },
      {
        "state": "FR",
        "billNumber": "cenv/L541-10-3",
        "billId": 108104
      },
      {
        "state": "VT",
        "billNumber": "H-142",
        "billId": 72481
      },
      {
        "state": "CN",
        "billNumber": "zhengce/content/2017-01/03/content_5156043.htm",
        "billId": 108496
      },
      {
        "state": "OR",
        "billNumber": "HB-3780",
        "billId": 72412
      },
      {
        "state": "CN",
        "billNumber": "4028abcc61277793016127d5c1e814c1",
        "billId": 108477
      },
      {
        "state": "JP",
        "billNumber": "412AC0000000110",
        "billId": 107855
      },
      {
        "state": "SE",
        "billNumber": "sfs-2014-1073",
        "billId": 108299
      },
      {
        "state": "ME",
        "billNumber": "LD-1541",
        "billId": 79534
      },
      {
        "state": "EU",
        "billNumber": "32001D0524",
        "billId": 107336
      },
      {
        "state": "OR",
        "billNumber": "SB-1520",
        "billId": 83268
      },
      {
        "state": "PL",
        "billNumber": "DU/2017/2056",
        "billId": 108373
      },
      {
        "state": "BR",
        "billNumber": "_ato2023-2026/2023/decreto/D11413.htm",
        "billId": 108334
      },
      {
        "state": "EU",
        "billNumber": "32004L0012",
        "billId": 107378
      },
      {
        "state": "LT",
        "billNumber": "TAIS.59267",
        "billId": 108428
      },
      {
        "state": "PL",
        "billNumber": "DU/2017/2422",
        "billId": 108363
      },
      {
        "state": "LU",
        "billNumber": "eli/etat/leg/loi/1994/06/17/n4/jo/fr",
        "billId": 108415
      },
      {
        "state": "CN",
        "billNumber": "ff8081818364d903018407f6c4887544",
        "billId": 108461
      },
      {
        "state": "LV",
        "billNumber": "124707",
        "billId": 108422
      },
      {
        "state": "PL",
        "billNumber": "DU/2018/992",
        "billId": 108361
      },
      {
        "state": "EU",
        "billNumber": "32008L0098",
        "billId": 107264
      }
    ]
  },
  {
    "lever": "material_restriction",
    "name": "Material Restrictions",
    "headline": "Avoid banned / restricted materials and formats",
    "direction": "Do not manufacture or import disposable plastic utensils for food/beverage.",
    "focus": [
      "Packaging",
      "Organics",
      "Electronics",
      "Hazardous materials",
      "Textiles",
      "Batteries",
      "Biobased"
    ],
    "appliesTo": {
      "generalLaws": 21,
      "specific": [
        {
          "label": "Plastic (rigid or unspecified)",
          "laws": 70
        },
        {
          "label": "Bags",
          "laws": 29
        },
        {
          "label": "Beverage containers",
          "laws": 13
        },
        {
          "label": "Caps and closures",
          "laws": 11
        },
        {
          "label": "Bottles",
          "laws": 8
        },
        {
          "label": "Cutlery and stirrers",
          "laws": 6
        }
      ]
    },
    "billCount": 94,
    "states": [
      "AT",
      "AU",
      "BR",
      "CA",
      "CH",
      "CN",
      "CO",
      "DE",
      "DK",
      "EE",
      "ES",
      "EU",
      "FI",
      "FR",
      "IE",
      "IN",
      "JP",
      "LU",
      "LV",
      "ME",
      "MX",
      "NL",
      "PE",
      "PL",
      "RI",
      "SE",
      "SI",
      "SK",
      "UK",
      "VT",
      "WA"
    ],
    "evidence": {
      "state": "BR",
      "bill": "2203624",
      "quote": "Prohibition on manufacturing disposable plastic utensils used for food and beverage consumption"
    },
    "examples": [
      {
        "action": "Do not manufacture or import disposable plastic utensils for food/beverage.",
        "state": "BR",
        "billNumber": "2203624",
        "billId": 111383,
        "quote": "Prohibition on manufacturing disposable plastic utensils used for food and beverage consumption"
      },
      {
        "action": "Eliminate single-use plastic carryout bags by January 1, 2024.",
        "state": "CO",
        "billNumber": "HB-21-1162",
        "billId": 72433,
        "quote": "On and after January 1, 2024: Do NOT provide single-use plastic carryout bags to customers (with limited inventory exception through June 1, 2024)"
      },
      {
        "action": "Do not use expanded polystyrene (EPS) for food containers, beverage containers, or beverage cups.",
        "state": "DE",
        "billNumber": "ewkverbotsv",
        "billId": 108224,
        "quote": "Food containers made of expanded polystyrene (EPS) intended for immediate consumption"
      }
    ],
    "feeImpact": {
      "malus": true,
      "bonus": false,
      "setJurisdictions": [
        "CH",
        "EE",
        "EU",
        "FR",
        "LV",
        "PL",
        "SI",
        "UK"
      ],
      "usPending": true,
      "examples": [
        {
          "jurisdiction": "CH",
          "amount": "0.3 CHF deposit minimum"
        }
      ]
    },
    "bills": [
      {
        "state": "BR",
        "billNumber": "2203624",
        "billId": 111383
      },
      {
        "state": "CO",
        "billNumber": "HB-21-1162",
        "billId": 72433
      },
      {
        "state": "DE",
        "billNumber": "ewkverbotsv",
        "billId": 108224
      },
      {
        "state": "PE",
        "billNumber": "ley-30884",
        "billId": 111349
      },
      {
        "state": "UK",
        "billNumber": "ssi/2021/410",
        "billId": 108176
      },
      {
        "state": "CA",
        "billNumber": "406_97_pit",
        "billId": 108587
      },
      {
        "state": "IE",
        "billNumber": "eli/2024/si/33/made/en",
        "billId": 108321
      },
      {
        "state": "UK",
        "billNumber": "ssi/2025/188",
        "billId": 108178
      },
      {
        "state": "IN",
        "billNumber": "227249",
        "billId": 111387
      },
      {
        "state": "AT",
        "billNumber": "20002086",
        "billId": 108327
      },
      {
        "state": "AU",
        "billNumber": "act-2021-031",
        "billId": 108643
      },
      {
        "state": "CN",
        "billNumber": "ff8081818364d903018407f6c4887544",
        "billId": 108461
      },
      {
        "state": "CN",
        "billNumber": "ff808181927f127601936667b5d41015",
        "billId": 108465
      },
      {
        "state": "EE",
        "billNumber": "113032019103",
        "billId": 108418
      },
      {
        "state": "EU",
        "billNumber": "32015L0720",
        "billId": 107334
      },
      {
        "state": "EU",
        "billNumber": "32022D0162",
        "billId": 107613
      },
      {
        "state": "FR",
        "billNumber": "JORFTEXT000053625694",
        "billId": 107832
      },
      {
        "state": "IN",
        "billNumber": "183721",
        "billId": 111386
      },
      {
        "state": "JP",
        "billNumber": "418M60000740001",
        "billId": 107928
      },
      {
        "state": "LU",
        "billNumber": "eli/etat/leg/loi/2017/03/21/a330/jo/fr",
        "billId": 108412
      },
      {
        "state": "LV",
        "billNumber": "57207",
        "billId": 108421
      },
      {
        "state": "NL",
        "billNumber": "BWBR0037392",
        "billId": 108241
      },
      {
        "state": "PL",
        "billNumber": "DU/2017/2056",
        "billId": 108373
      },
      {
        "state": "SE",
        "billNumber": "sfs-2021-1002",
        "billId": 108289
      },
      {
        "state": "UK",
        "billNumber": "wsi/2023/1149",
        "billId": 108175
      },
      {
        "state": "UK",
        "billNumber": "wsi/2023/1288",
        "billId": 108174
      },
      {
        "state": "WA",
        "billNumber": "SB-5284",
        "billId": 104217
      },
      {
        "state": "ME",
        "billNumber": "LD-1467",
        "billId": 72366
      },
      {
        "state": "AT",
        "billNumber": "20008902",
        "billId": 108328
      },
      {
        "state": "EU",
        "billNumber": "32023D1060",
        "billId": 107719
      },
      {
        "state": "FR",
        "billNumber": "JORFTEXT000042753962",
        "billId": 107830
      },
      {
        "state": "SE",
        "billNumber": "sfs-2018-1462",
        "billId": 108294
      },
      {
        "state": "UK",
        "billNumber": "ssi/2020/154",
        "billId": 108182
      },
      {
        "state": "UK",
        "billNumber": "ssi/2025/189",
        "billId": 108177
      },
      {
        "state": "ES",
        "billNumber": "BOE-A-2022-5809",
        "billId": 108267
      },
      {
        "state": "EU",
        "billNumber": "32025R0351",
        "billId": 107713
      },
      {
        "state": "PL",
        "billNumber": "DU/2023/1658",
        "billId": 108368
      },
      {
        "state": "PL",
        "billNumber": "DU/2019/542",
        "billId": 108371
      },
      {
        "state": "UK",
        "billNumber": "uksi/2020/904",
        "billId": 108143
      },
      {
        "state": "SE",
        "billNumber": "sfs-2005-220",
        "billId": 108310
      },
      {
        "state": "FR",
        "billNumber": "cenv/L541-10-3",
        "billId": 108104
      },
      {
        "state": "CN",
        "billNumber": "4028abcc61277793016127c954530a34",
        "billId": 108446
      },
      {
        "state": "CN",
        "billNumber": "4028abcc61277793016127e112bb1ff4",
        "billId": 108449
      },
      {
        "state": "JP",
        "billNumber": "504CO0000000025",
        "billId": 107865
      },
      {
        "state": "LV",
        "billNumber": "124707",
        "billId": 108422
      },
      {
        "state": "NL",
        "billNumber": "BWBR0046477",
        "billId": 108260
      },
      {
        "state": "CO",
        "billNumber": "HB-22-1355",
        "billId": 72416
      },
      {
        "state": "FR",
        "billNumber": "JORFTEXT000025423069",
        "billId": 108042
      },
      {
        "state": "JP",
        "billNumber": "413M60000740001",
        "billId": 107916
      },
      {
        "state": "CA",
        "billNumber": "regulation/210391",
        "billId": 108593
      },
      {
        "state": "CH",
        "billNumber": "cc/2000/299",
        "billId": 108340
      },
      {
        "state": "FR",
        "billNumber": "JORFTEXT000041553759",
        "billId": 107838
      },
      {
        "state": "SI",
        "billNumber": "2021-01-1053",
        "billId": 108432
      },
      {
        "state": "CA",
        "billNumber": "111_97_pit",
        "billId": 108589
      },
      {
        "state": "PL",
        "billNumber": "DU/2018/150",
        "billId": 108372
      },
      {
        "state": "EU",
        "billNumber": "32004L0012",
        "billId": 107378
      },
      {
        "state": "EU",
        "billNumber": "32021R1929",
        "billId": 107621
      },
      {
        "state": "JP",
        "billNumber": "413M60000740002",
        "billId": 107917
      },
      {
        "state": "FR",
        "billNumber": "JORFTEXT000043458675",
        "billId": 107815
      },
      {
        "state": "EE",
        "billNumber": "918053",
        "billId": 108419
      },
      {
        "state": "PL",
        "billNumber": "DU/2020/1114",
        "billId": 108370
      },
      {
        "state": "PL",
        "billNumber": "DU/2024/927",
        "billId": 108366
      },
      {
        "state": "EU",
        "billNumber": "32025R0040",
        "billId": 107258
      },
      {
        "state": "EU",
        "billNumber": "32023D2106",
        "billId": 107710
      },
      {
        "state": "PL",
        "billNumber": "DU/2023/1587",
        "billId": 108344
      },
      {
        "state": "PL",
        "billNumber": "DU/2023/160",
        "billId": 108369
      },
      {
        "state": "SK",
        "billNumber": "2019/302",
        "billId": 108427
      },
      {
        "state": "PL",
        "billNumber": "DU/2024/1911",
        "billId": 108365
      },
      {
        "state": "CA",
        "billNumber": "SB-303",
        "billId": 733
      },
      {
        "state": "DK",
        "billNumber": "lta/2025/882",
        "billId": 108400
      },
      {
        "state": "FR",
        "billNumber": "JORFTEXT000032187830",
        "billId": 108011
      },
      {
        "state": "MX",
        "billNumber": "LGPGIR",
        "billId": 111332
      },
      {
        "state": "UK",
        "billNumber": "nisr/2020/285",
        "billId": 108144
      },
      {
        "state": "FR",
        "billNumber": "JORFTEXT000049184670",
        "billId": 107816
      },
      {
        "state": "UK",
        "billNumber": "ssi/2025/10",
        "billId": 108142
      },
      {
        "state": "JP",
        "billNumber": "504M60001400001",
        "billId": 107940
      },
      {
        "state": "CO",
        "billNumber": "HB22-1355",
        "billId": 104215
      },
      {
        "state": "VT",
        "billNumber": "H-915",
        "billId": 1213
      },
      {
        "state": "FI",
        "billNumber": "2021/1029",
        "billId": 108409
      },
      {
        "state": "VT",
        "billNumber": "H-142",
        "billId": 72481
      },
      {
        "state": "EU",
        "billNumber": "32021D1752",
        "billId": 107618
      },
      {
        "state": "CN",
        "billNumber": "zhengce/zhengceku/2021-02/22/content_5588274.htm",
        "billId": 108498
      },
      {
        "state": "UK",
        "billNumber": "wsi/2011/551",
        "billId": 108196
      },
      {
        "state": "JP",
        "billNumber": "508M60000740004",
        "billId": 107957
      },
      {
        "state": "PL",
        "billNumber": "DU/2018/21",
        "billId": 108362
      },
      {
        "state": "PL",
        "billNumber": "DU/2020/797",
        "billId": 108354
      },
      {
        "state": "EU",
        "billNumber": "32005D0270",
        "billId": 107391
      },
      {
        "state": "CN",
        "billNumber": "ff8081818a1cb709018a24ff766d20df",
        "billId": 108469
      },
      {
        "state": "AU",
        "billNumber": "act-2011-031",
        "billId": 108640
      },
      {
        "state": "JP",
        "billNumber": "407CO0000000411",
        "billId": 107858
      },
      {
        "state": "EU",
        "billNumber": "32021D1384",
        "billId": 107619
      },
      {
        "state": "FR",
        "billNumber": "JORFTEXT000047274648",
        "billId": 107848
      },
      {
        "state": "PL",
        "billNumber": "DU/2019/1403",
        "billId": 108356
      },
      {
        "state": "RI",
        "billNumber": "SB-996",
        "billId": 79521
      }
    ]
  },
  {
    "lever": "labeling_marking",
    "name": "Labeling & Marking",
    "headline": "Apply required recyclability / disposal labeling",
    "direction": "Label recycled packaging with percentage recycled content per IS 14534:2023.",
    "focus": [
      "Packaging",
      "Electronics",
      "Organics",
      "Batteries",
      "Hazardous materials",
      "Textiles",
      "Construction"
    ],
    "appliesTo": {
      "generalLaws": 52,
      "specific": [
        {
          "label": "Labels",
          "laws": 46
        },
        {
          "label": "Plastic (rigid or unspecified)",
          "laws": 14
        },
        {
          "label": "Beverage containers",
          "laws": 13
        },
        {
          "label": "Bottles",
          "laws": 5
        },
        {
          "label": "Glass",
          "laws": 3
        },
        {
          "label": "Bags",
          "laws": 2
        }
      ]
    },
    "billCount": 115,
    "states": [
      "AT",
      "AU",
      "BR",
      "CA",
      "CH",
      "CL",
      "CN",
      "CO",
      "DE",
      "DK",
      "ES",
      "EU",
      "FI",
      "FR",
      "IE",
      "IN",
      "JP",
      "LT",
      "LV",
      "ME",
      "MI",
      "MN",
      "MX",
      "NL",
      "OR",
      "PL",
      "SE",
      "SI",
      "SK",
      "UK",
      "UY",
      "VT"
    ],
    "evidence": {
      "state": "IN",
      "bill": "227249",
      "quote": "Recycled plastic packaging must bear label specifying percentage of recycled plastic and conform to IS 14534:2023"
    },
    "examples": [
      {
        "action": "Label recycled packaging with percentage recycled content per IS 14534:2023.",
        "state": "IN",
        "billNumber": "227249",
        "billId": 111387,
        "quote": "Recycled plastic packaging must bear label specifying percentage of recycled plastic and conform to IS 14534:2023"
      },
      {
        "action": "Mark metal beverage packaging with 'Statiegeld' label, minimum 1.2 mm font size.",
        "state": "NL",
        "billNumber": "BWBR0037392",
        "billId": 108241,
        "quote": "Metal beverage packaging subject to deposit must bear the word 'Statiegeld' in a minimum font size of 1.2 mm"
      },
      {
        "action": "Print separate collection mark on battery/packaging: 3% of largest side area (max 5cm×5cm).",
        "state": "UK",
        "billNumber": "uksi/1994/232",
        "billId": 108170,
        "quote": "Print a separate collection mark on the battery, accumulator, or its packaging covering at least 3% of the area of the largest side (up to maximum 5cm x 5cm); for cylindrical cells, 3% of half the surface area (max 5cm x 5cm); if mark would be smaller than 0.5cm x 0.5cm, mark the packaging with a 1cm x 1cm mark instead."
      }
    ],
    "feeImpact": {
      "malus": true,
      "bonus": true,
      "setJurisdictions": [
        "AU",
        "CN",
        "DK",
        "FR"
      ],
      "usPending": true,
      "examples": []
    },
    "bills": [
      {
        "state": "IN",
        "billNumber": "227249",
        "billId": 111387
      },
      {
        "state": "NL",
        "billNumber": "BWBR0037392",
        "billId": 108241
      },
      {
        "state": "UK",
        "billNumber": "uksi/1994/232",
        "billId": 108170
      },
      {
        "state": "CA",
        "billNumber": "406_97_pit",
        "billId": 108587
      },
      {
        "state": "CN",
        "billNumber": "4028abcc61277793016128016d2f42e7",
        "billId": 108445
      },
      {
        "state": "AU",
        "billNumber": "act-2001-058",
        "billId": 108642
      },
      {
        "state": "AU",
        "billNumber": "act-2022-005",
        "billId": 108641
      },
      {
        "state": "CA",
        "billNumber": "SB-343",
        "billId": 81917
      },
      {
        "state": "CH",
        "billNumber": "cc/2000/299",
        "billId": 108340
      },
      {
        "state": "CH",
        "billNumber": "cc/2021/633",
        "billId": 108337
      },
      {
        "state": "CN",
        "billNumber": "4028abcc61277793016127e112bb1ff4",
        "billId": 108449
      },
      {
        "state": "CN",
        "billNumber": "4028abcc61277793016127fab8a83b90",
        "billId": 108471
      },
      {
        "state": "DK",
        "billNumber": "lta/2019/1218",
        "billId": 108404
      },
      {
        "state": "EU",
        "billNumber": "32009R0641",
        "billId": 107299
      },
      {
        "state": "EU",
        "billNumber": "32010R1103",
        "billId": 107419
      },
      {
        "state": "EU",
        "billNumber": "32020R0762",
        "billId": 107585
      },
      {
        "state": "EU",
        "billNumber": "32020R2151",
        "billId": 107601
      },
      {
        "state": "EU",
        "billNumber": "32024L0232",
        "billId": 107559
      },
      {
        "state": "EU",
        "billNumber": "32025R2269",
        "billId": 107759
      },
      {
        "state": "FR",
        "billNumber": "JORFTEXT000029958108",
        "billId": 108041
      },
      {
        "state": "FR",
        "billNumber": "JORFTEXT000041553759",
        "billId": 107838
      },
      {
        "state": "FR",
        "billNumber": "JORFTEXT000043714227",
        "billId": 107847
      },
      {
        "state": "FR",
        "billNumber": "JORFTEXT000046005259",
        "billId": 107846
      },
      {
        "state": "IE",
        "billNumber": "eli/2024/si/33/made/en",
        "billId": 108321
      },
      {
        "state": "IN",
        "billNumber": "183721",
        "billId": 111386
      },
      {
        "state": "JP",
        "billNumber": "413M60000740001",
        "billId": 107916
      },
      {
        "state": "JP",
        "billNumber": "413M60000740002",
        "billId": 107917
      },
      {
        "state": "LT",
        "billNumber": "TAIS.161216",
        "billId": 108429
      },
      {
        "state": "LV",
        "billNumber": "267716",
        "billId": 108423
      },
      {
        "state": "ME",
        "billNumber": "LD-1564",
        "billId": 83401
      },
      {
        "state": "ME",
        "billNumber": "LD-1909",
        "billId": 83470
      },
      {
        "state": "MI",
        "billNumber": "SB-416",
        "billId": 73159
      },
      {
        "state": "NL",
        "billNumber": "BWBR0004785",
        "billId": 108240
      },
      {
        "state": "NL",
        "billNumber": "BWBR0034782",
        "billId": 108245
      },
      {
        "state": "OR",
        "billNumber": "SB-1520",
        "billId": 83268
      },
      {
        "state": "PL",
        "billNumber": "DU/2005/1495",
        "billId": 108386
      },
      {
        "state": "PL",
        "billNumber": "DU/2023/1852",
        "billId": 108367
      },
      {
        "state": "PL",
        "billNumber": "DU/2024/1911",
        "billId": 108365
      },
      {
        "state": "SE",
        "billNumber": "sfs-2005-209",
        "billId": 108311
      },
      {
        "state": "SE",
        "billNumber": "sfs-2005-220",
        "billId": 108310
      },
      {
        "state": "SE",
        "billNumber": "sfs-2018-1462",
        "billId": 108294
      },
      {
        "state": "SE",
        "billNumber": "sfs-2021-998",
        "billId": 108287
      },
      {
        "state": "SI",
        "billNumber": "2021-01-2724",
        "billId": 108436
      },
      {
        "state": "SK",
        "billNumber": "2019/302",
        "billId": 108427
      },
      {
        "state": "UK",
        "billNumber": "ssi/2020/154",
        "billId": 108182
      },
      {
        "state": "UK",
        "billNumber": "ssi/2023/201",
        "billId": 108180
      },
      {
        "state": "UK",
        "billNumber": "ssi/2025/188",
        "billId": 108178
      },
      {
        "state": "UK",
        "billNumber": "ssi/2025/189",
        "billId": 108177
      },
      {
        "state": "VT",
        "billNumber": "H-175",
        "billId": 72450
      },
      {
        "state": "FR",
        "billNumber": "cenv/L541-10-3",
        "billId": 108104
      },
      {
        "state": "CO",
        "billNumber": "senado:ley_1672_2013",
        "billId": 111339
      },
      {
        "state": "DE",
        "billNumber": "elektrog_2015",
        "billId": 108218
      },
      {
        "state": "LV",
        "billNumber": "57207",
        "billId": 108421
      },
      {
        "state": "EU",
        "billNumber": "32009D0292",
        "billId": 107529
      },
      {
        "state": "FI",
        "billNumber": "2021/714",
        "billId": 108406
      },
      {
        "state": "FR",
        "billNumber": "cenv/L541-10-18",
        "billId": 108106
      },
      {
        "state": "BR",
        "billNumber": "2565302",
        "billId": 111365
      },
      {
        "state": "JP",
        "billNumber": "403AC0000000048",
        "billId": 107692
      },
      {
        "state": "JP",
        "billNumber": "412AC0000000110",
        "billId": 107855
      },
      {
        "state": "MN",
        "billNumber": "SF-4679",
        "billId": 1222
      },
      {
        "state": "SE",
        "billNumber": "sfs-2008-834",
        "billId": 108305
      },
      {
        "state": "SI",
        "billNumber": "2021-01-1053",
        "billId": 108432
      },
      {
        "state": "SI",
        "billNumber": "2024-01-2498",
        "billId": 108435
      },
      {
        "state": "SK",
        "billNumber": "2015/373",
        "billId": 108425
      },
      {
        "state": "CA",
        "billNumber": "SB-1013",
        "billId": 851
      },
      {
        "state": "AT",
        "billNumber": "20002086",
        "billId": 108327
      },
      {
        "state": "EU",
        "billNumber": "32025R0040",
        "billId": 107258
      },
      {
        "state": "FI",
        "billNumber": "2021/1029",
        "billId": 108409
      },
      {
        "state": "MN",
        "billNumber": "HF-4565",
        "billId": 1221
      },
      {
        "state": "NL",
        "billNumber": "BWBR0018139",
        "billId": 108243
      },
      {
        "state": "NL",
        "billNumber": "BWBR0032405",
        "billId": 108246
      },
      {
        "state": "PL",
        "billNumber": "DU/2023/1658",
        "billId": 108368
      },
      {
        "state": "PL",
        "billNumber": "DU/2024/927",
        "billId": 108366
      },
      {
        "state": "UY",
        "billNumber": "leyes/19829-2019",
        "billId": 111336
      },
      {
        "state": "VT",
        "billNumber": "H-915",
        "billId": 1213
      },
      {
        "state": "IE",
        "billNumber": "eli/2014/si/283/made/en",
        "billId": 108323
      },
      {
        "state": "CN",
        "billNumber": "ff8081818d736e08018d786bd28914b5",
        "billId": 108480
      },
      {
        "state": "JP",
        "billNumber": "420M60000600001",
        "billId": 107931
      },
      {
        "state": "UK",
        "billNumber": "uksi/1999/3447",
        "billId": 108137
      },
      {
        "state": "CA",
        "billNumber": "111_97_pit",
        "billId": 108589
      },
      {
        "state": "CN",
        "billNumber": "4028abcc61277793016127f631443681",
        "billId": 108444
      },
      {
        "state": "CN",
        "billNumber": "ff808181865edc140186d8920a3423b2",
        "billId": 108478
      },
      {
        "state": "CN",
        "billNumber": "ff808181927f127601936667b5d41015",
        "billId": 108465
      },
      {
        "state": "FR",
        "billNumber": "JORFTEXT000042837821",
        "billId": 107786
      },
      {
        "state": "FR",
        "billNumber": "JORFTEXT000049375942",
        "billId": 107833
      },
      {
        "state": "JP",
        "billNumber": "418M60000740001",
        "billId": 107928
      },
      {
        "state": "OR",
        "billNumber": "SB-123",
        "billId": 82818
      },
      {
        "state": "EU",
        "billNumber": "31997D0129",
        "billId": 107478
      },
      {
        "state": "PL",
        "billNumber": "DU/2019/542",
        "billId": 108371
      },
      {
        "state": "CL",
        "billNumber": "1090894",
        "billId": 108275
      },
      {
        "state": "ES",
        "billNumber": "BOE-A-2006-9832",
        "billId": 108273
      },
      {
        "state": "IN",
        "billNumber": "183723",
        "billId": 111390
      },
      {
        "state": "JP",
        "billNumber": "345AC0000000137",
        "billId": 107854
      },
      {
        "state": "LT",
        "billNumber": "TAIS.59267",
        "billId": 108428
      },
      {
        "state": "UY",
        "billNumber": "leyes/17849-2004",
        "billId": 111334
      },
      {
        "state": "BR",
        "billNumber": "_ato2023-2026/2025/decreto/D12688.htm",
        "billId": 108335
      },
      {
        "state": "CN",
        "billNumber": "ff80818194a5cf290194da1c80c547bb",
        "billId": 108481
      },
      {
        "state": "EU",
        "billNumber": "32018L0852",
        "billId": 107472
      },
      {
        "state": "FR",
        "billNumber": "JORFTEXT000042753962",
        "billId": 107830
      },
      {
        "state": "CN",
        "billNumber": "zhengce/zhengceku/2021-02/22/content_5588274.htm",
        "billId": 108498
      },
      {
        "state": "CN",
        "billNumber": "ff8081818a1cb709018a24ff766d20df",
        "billId": 108469
      },
      {
        "state": "NL",
        "billNumber": "BWBR0046477",
        "billId": 108260
      },
      {
        "state": "PL",
        "billNumber": "DU/2021/1648",
        "billId": 108352
      },
      {
        "state": "EU",
        "billNumber": "32025L1892",
        "billId": 107686
      },
      {
        "state": "BR",
        "billNumber": "_ato2023-2026/2023/decreto/D11413.htm",
        "billId": 108334
      },
      {
        "state": "UK",
        "billNumber": "nisr/2023/25",
        "billId": 108158
      },
      {
        "state": "CA",
        "billNumber": "AB-1311",
        "billId": 81168
      },
      {
        "state": "MX",
        "billNumber": "LGPGIR",
        "billId": 111332
      },
      {
        "state": "EU",
        "billNumber": "32001D0118",
        "billId": 107540
      },
      {
        "state": "JP",
        "billNumber": "508M60000740004",
        "billId": 107957
      },
      {
        "state": "PL",
        "billNumber": "DU/2021/779",
        "billId": 108353
      },
      {
        "state": "PL",
        "billNumber": "DU/2019/1403",
        "billId": 108356
      },
      {
        "state": "PL",
        "billNumber": "DU/2020/797",
        "billId": 108354
      },
      {
        "state": "UK",
        "billNumber": "uksi/2024/1332",
        "billId": 108115
      },
      {
        "state": "UK",
        "billNumber": "ukpga/2021/30",
        "billId": 108114
      }
    ]
  },
  {
    "lever": "compostability",
    "name": "Compostability",
    "headline": "Use certified-compostable materials where specified",
    "direction": "If compostable, label 'compostable only under industrial composting' per IS/ISO 17088:2021.",
    "focus": [
      "Packaging",
      "Organics",
      "Electronics",
      "Textiles",
      "Biobased",
      "Furniture",
      "Batteries"
    ],
    "appliesTo": {
      "generalLaws": 4,
      "specific": [
        {
          "label": "Compostable / bio-based",
          "laws": 14
        },
        {
          "label": "Bags",
          "laws": 3
        },
        {
          "label": "Plastic (rigid or unspecified)",
          "laws": 2
        },
        {
          "label": "Labels",
          "laws": 1
        }
      ]
    },
    "billCount": 20,
    "states": [
      "CA",
      "CN",
      "CZ",
      "EU",
      "FR",
      "IN",
      "JP",
      "PE",
      "PL",
      "UK",
      "UY",
      "WA"
    ],
    "evidence": {
      "state": "IN",
      "bill": "227249",
      "quote": "Compostable plastic packaging must bear label 'compostable only under industrial composting' and conform to IS/ISO 17088:2021"
    },
    "examples": [
      {
        "action": "If compostable, label 'compostable only under industrial composting' per IS/ISO 17088:2021.",
        "state": "IN",
        "billNumber": "227249",
        "billId": 111387,
        "quote": "Compostable plastic packaging must bear label 'compostable only under industrial composting' and conform to IS/ISO 17088:2021"
      },
      {
        "action": "Use certified compostable materials to fall outside collection and management obligations.",
        "state": "CA",
        "billNumber": "regulation/210391",
        "billId": 108593,
        "quote": "Certified compostable products and packaging: exempt from collection obligations (Part IV), alternative collection system registration (Part V), management requirement calculation (Part VI), and promotion and education obligations (Part VIII)"
      },
      {
        "action": "Do not label industrial-only compostable plastic as 'compostable'.",
        "state": "FR",
        "billNumber": "JORFTEXT000041553759",
        "billId": 107838,
        "quote": "Prohibition: plastic products and packaging whose compostability can only be achieved in industrial composting units may NOT bear the label 'compostable' (Art. 13)"
      }
    ],
    "feeImpact": {
      "malus": false,
      "bonus": true,
      "setJurisdictions": [],
      "usPending": true,
      "examples": []
    },
    "bills": [
      {
        "state": "IN",
        "billNumber": "227249",
        "billId": 111387
      },
      {
        "state": "CA",
        "billNumber": "regulation/210391",
        "billId": 108593
      },
      {
        "state": "FR",
        "billNumber": "JORFTEXT000041553759",
        "billId": 107838
      },
      {
        "state": "FR",
        "billNumber": "JORFTEXT000042753962",
        "billId": 107830
      },
      {
        "state": "PE",
        "billNumber": "ley-30884",
        "billId": 111349
      },
      {
        "state": "CA",
        "billNumber": "SB-54",
        "billId": 865
      },
      {
        "state": "CN",
        "billNumber": "ff80808175265dd40176b843949f3d0c",
        "billId": 108475
      },
      {
        "state": "UY",
        "billNumber": "leyes/19829-2019",
        "billId": 111336
      },
      {
        "state": "CN",
        "billNumber": "4028abcc61277793016127e112bb1ff4",
        "billId": 108449
      },
      {
        "state": "EU",
        "billNumber": "32025R0040",
        "billId": 107258
      },
      {
        "state": "EU",
        "billNumber": "32018L0852",
        "billId": 107472
      },
      {
        "state": "IN",
        "billNumber": "183721",
        "billId": 111386
      },
      {
        "state": "EU",
        "billNumber": "32001D0524",
        "billId": 107336
      },
      {
        "state": "CZ",
        "billNumber": "2020/541",
        "billId": 108438
      },
      {
        "state": "WA",
        "billNumber": "SB-5284",
        "billId": 104217
      },
      {
        "state": "JP",
        "billNumber": "413M60001200002",
        "billId": 107919
      },
      {
        "state": "PL",
        "billNumber": "DU/2021/1648",
        "billId": 108352
      },
      {
        "state": "UK",
        "billNumber": "ukpga/2003/29",
        "billId": 108183
      },
      {
        "state": "UK",
        "billNumber": "nisr/2020/285",
        "billId": 108144
      },
      {
        "state": "CA",
        "billNumber": "AB-1857",
        "billId": 82616
      }
    ]
  },
  {
    "lever": "repairability_durability",
    "name": "Repairability & Durability",
    "headline": "Design for repairability, spare-parts access, and longevity",
    "direction": "Improve product/container durability and maintain repair service systems.",
    "focus": [
      "Packaging",
      "Electronics",
      "Textiles",
      "Organics",
      "Biobased",
      "Batteries"
    ],
    "appliesTo": {
      "generalLaws": 4,
      "specific": [
        {
          "label": "Wood",
          "laws": 3
        },
        {
          "label": "Beverage containers",
          "laws": 1
        },
        {
          "label": "Glass",
          "laws": 1
        }
      ]
    },
    "billCount": 8,
    "states": [
      "CA",
      "CO",
      "EU",
      "JP",
      "ME",
      "NL"
    ],
    "evidence": {
      "state": "JP",
      "bill": "412AC0000000110",
      "quote": "Improve durability of products and containers, maintain repair service systems, and take other measures to suppress products/containers from becoming waste"
    },
    "examples": [
      {
        "action": "Improve product/container durability and maintain repair service systems.",
        "state": "JP",
        "billNumber": "412AC0000000110",
        "billId": 107855,
        "quote": "Improve durability of products and containers, maintain repair service systems, and take other measures to suppress products/containers from becoming waste"
      },
      {
        "action": "Improve repairability and durability to reduce eco-modulated fees.",
        "state": "NL",
        "billNumber": "BWBR0044197",
        "billId": 108234,
        "quote": "Contributions must be differentiated per substance, mixture, product, or group of similar products where possible, taking into account full lifecycle, durability, repairability, reusability, recyclability, and presence of hazardous substances."
      },
      {
        "action": "Wooden packaging repaired for reuse may count toward packaging recycling targets.",
        "state": "EU",
        "billNumber": "32018L0852",
        "billId": 107472,
        "quote": "Wooden packaging repaired for reuse may be taken into account for attaining packaging recycling targets"
      }
    ],
    "feeImpact": {
      "malus": false,
      "bonus": true,
      "setJurisdictions": [
        "EU",
        "NL"
      ],
      "usPending": true,
      "examples": []
    },
    "bills": [
      {
        "state": "JP",
        "billNumber": "412AC0000000110",
        "billId": 107855
      },
      {
        "state": "NL",
        "billNumber": "BWBR0044197",
        "billId": 108234
      },
      {
        "state": "EU",
        "billNumber": "32018L0852",
        "billId": 107472
      },
      {
        "state": "CA",
        "billNumber": "AB-962",
        "billId": 79926
      },
      {
        "state": "EU",
        "billNumber": "32019D0665",
        "billId": 107609
      },
      {
        "state": "CO",
        "billNumber": "HB-22-1355",
        "billId": 72416
      },
      {
        "state": "ME",
        "billNumber": "LD-1423",
        "billId": 80310
      },
      {
        "state": "NL",
        "billNumber": "BWBR0045640",
        "billId": 108238
      }
    ]
  }
];
