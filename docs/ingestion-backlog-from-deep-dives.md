# Ingestion backlog from deep dives (2026-12-12)

Rules the product deep dives found that prod lacks, but that don't block a page. They seed the next ingestion round. Built by `scripts/deep_dive_backlog.py` from the saved sweeps; see docs/deep-dive-process.md. Each country's findings across dives, with how well each rule is evidenced, are in docs/deep-dive-country-profiles.md.

## New-region candidates: 82 jurisdictions prod doesn't hold

| Jurisdiction | Continent | Top score | Dives | Strongest rule found | Official feed |
|---|---|---|---|---|---|
| MD | Europe | 9 | bags, cups, electronics, transit | Packaging tax (taxa pe ambalaje), Law on payment for environmental pol |  |
| MU | Africa | 9 | bags, cups | Environment (Control of Single Use Plastic Products) Regulations 2020 |  |
| AU-SA | Oceania | 8 | bags, cups, electronics, transit | SA Regulations: plastic barrier (produce) bags | https://www.legislation.sa.gov.au |
| BD | Asia | 8 | bags, cups, electronics, transit | Polythene shopping bag ban under Environment Conservation Act s.6A | http://bdlaws.minlaw.gov.bd/ |
| BS | Latin America | 8 | bags, cups | Same Act, s. 9 (checkout bag fee for compostable bags) |  |
| BW | Africa | 8 | bags | Waste Management (Plastic Carrier Bags and Plastic Flat Bags Prohibiti |  |
| BY | Europe | 8 | bags, cups, transit | EPR payment for plastic bags (goods list) |  |
| CA-AB | North America | 8 | bags, cups, electronics | Circular Materials Alberta fee: LDPE/HDPE film carry-out bags | https://knowledge.werecycle.ca/@api/deki/files/6703/2027-Circular-Materials-National-Provincial-Material-FeeRate_v2s.xlsx |
| CA-MB | North America | 8 | bags, cups, electronics | MMSM (2026) / Recycle Manitoba (2027) fee: LDPE/HDPE film carry-out ba | https://knowledge.werecycle.ca/@api/deki/files/6703/2027-Circular-Materials-National-Provincial-Material-FeeRate_v2s.xlsx |
| CA-NB | North America | 8 | bags, cups, electronics | Circular Materials New Brunswick fee: LDPE/HDPE film carry-out bags | https://knowledge.werecycle.ca/@api/deki/files/6703/2027-Circular-Materials-National-Provincial-Material-FeeRate_v2s.xlsx |
| CA-NL | North America | 8 | bags, electronics | Electronic Products Stewardship Program (EPRA NL) |  |
| CA-NS | North America | 8 | bags, cups, electronics | Circular Materials Nova Scotia fee: LDPE/HDPE film carry-out bags | https://knowledge.werecycle.ca/@api/deki/files/6703/2027-Circular-Materials-National-Provincial-Material-FeeRate_v2s.xlsx |
| CA-NT | North America | 8 | electronics | Electronics Recycling Regulations surcharge |  |
| CA-PE | North America | 8 | bags, electronics | Plastic Bag Reduction Act: ask first and $1 minimum for reusable bags |  |
| CA-QC | North America | 8 | bags, cups, electronics, transit | ÉEQ PFP: Pellicules et sacs d'emplettes en HDPE ou LDPE |  |
| CA-SK | North America | 8 | bags, cups, electronics | SK Recycles fee: LDPE/HDPE film carry-out bags | https://knowledge.werecycle.ca/@api/deki/files/6703/2027-Circular-Materials-National-Provincial-Material-FeeRate_v2s.xlsx |
| CA-YT | North America | 8 | electronics | Designated Materials Regulation - electronic and electrical product su |  |
| CM | Africa | 8 | bags, cups, electronics, transit | Prior technical visa for manufacture/import/sale of EEE |  |
| DO | Latin America | 8 | bags, cups, electronics | Ley 98-25 art. 27 (no free single-use plastic bags) |  |
| DZ | Africa | 8 | bags, transit | Taxe sur les sacs en plastique importés et/ou produits localement (TSP |  |
| ET | Africa | 8 | bags, cups, electronics | Solid Waste Management and Disposal Proclamation - single-use plastics |  |
| GH | Africa | 8 | bags, cups, electronics, transit | Environmental excise duty on plastic and plastic products |  |
| LK | Asia | 8 | bags, cups, electronics | Consumer Affairs Authority Direction No. 95 - no free shopping bags | https://www.documents.gov.lk/, https://www.documents.gov.lk |
| MA | Africa | 8 | bags, cups, transit | Loi n° 77-15 portant interdiction de la fabrication, de l'importation, |  |
| ME | Europe | 8 | bags, cups, electronics, transit | Seller's fee on bags over 50 µm |  |
| MK | Europe | 8 | bags, cups, electronics, transit | Mandatory 15 denar fee on biodegradable bags |  |
| MZ | Africa | 8 | bags, cups, transit | Regulamento sobre a Gestão e Controlo do Saco de Plástico |  |
| NA | Africa | 8 | bags | Environmental levy on plastic carrier bags (Customs and Excise Act Sch |  |
| OM | Middle East | 8 | bags | Environment Authority Decision 8/2024 - thin bag ban | https://qanoon.om/ |
| RS | Europe | 8 | bags, cups, electronics, transit | Environmental fee on plastic bags (naknada za plastične kese) |  |
| SC | Africa | 8 | bags, cups | Environment Protection (Restriction on manufacturing, importation, dis |  |
| SN | Africa | 8 | bags, cups, transit | Loi relative à la prévention et à la réduction de l'incidence sur l'en |  |
| TZ | Africa | 8 | bags, electronics | Environmental Management (Prohibition of Plastic Carrier Bags and Plas | https://tanzlii.org |
| ZA | Africa | 8 | bags, cups, electronics, transit | Plastic Carrier Bags and Plastic Flat Bags Regulations (compulsory spe | https://www.gpwonline.co.za |
| AE | Middle East | 7 | bags, cups, electronics | Ministerial Resolution 380/2022 on single-use products - shopping bags | https://dlp.dubai.gov.ae/ |
| AL | Europe | 7 | bags, cups, transit | Waste law amendment: plastic carrier bag ban |  |
| AR | Latin America | 7 | bags, cups, electronics, transit | Buenos Aires Province Ley 13.868 (polyethylene bag ban) | https://boletinoficial.buenosaires.gob.ar, https://normas.gba.gob.ar |
| AU-ACT | Oceania | 7 | bags, cups, transit | ACT ban on plastic shopping bags (lightweight and heavyweight) | https://www.legislation.act.gov.au |
| AU-NSW | Oceania | 7 | cups, electronics, transit | Plastic Reduction and Circular Economy Act 2021 (NSW): EPS food servic | https://legislation.nsw.gov.au/view/whole/xml/, legislation.nsw.gov.au (blocks automated fetches) |
| AU-NT | Oceania | 7 | bags, cups | Environment Protection (Beverage Containers and Plastic Bags) Act 2011 | https://legislation.nt.gov.au |
| AU-QLD | Oceania | 7 | cups, transit | Queensland single-use plastic items ban: EPS takeaway cups | https://www.legislation.qld.gov.au (XML whole-act endpoint), https://www.legislation.qld.gov.au |
| AU-TAS | Oceania | 7 | bags, cups, transit | Plastic Shopping Bags Ban Act 2013 (Tas) | https://www.legislation.tas.gov.au |
| AU-VIC | Oceania | 7 | bags, cups, electronics, transit | Victoria plastic bag ban | https://www.legislation.vic.gov.au |
| AU-WA | Oceania | 7 | bags, cups, electronics, transit | Environmental Protection (Prohibited Plastics and Balloons) Regulation | https://www.legislation.wa.gov.au |
| BA | Europe | 7 | bags, cups, electronics, transit | FBiH Environmental Fund packaging fee - plastic (plastika) |  |
| BB | Latin America | 7 | bags, cups | Control of Disposable Plastics Act, 2019 as amended by Act 2019-60 |  |
| BH | Middle East | 7 | bags, cups, electronics | MOIC Resolution 7/2026 banning single-use plastic bags under 57 µm |  |
| BO | Latin America | 7 | cups, electronics, transit | REP régimen under Ley 755 / DS 2954 / RM 334-2024 |  |
| BZ | Latin America | 7 | bags, cups | Environmental Protection (Pollution from Plastics) Regulations, 2020 |  |
| CI | Africa | 7 | bags, electronics | Décret portant interdiction de la production, de l'importation, de la  |  |
| CR | Latin America | 7 | bags, cups, electronics, transit | Ley 9786, art. 4 (plastic bag prohibition) | http://www.pgrweb.go.cr/scij/ (SCIJ), http://www.pgrweb.go.cr/scij/ |
| EG | Africa | 7 | bags, cups | EPR for plastic shopping bags |  |
| FJ | Oceania | 7 | bags, cups | Environment Management (Budget Amendment) Act 2019: s 45A plastic bag  |  |
| GE | Europe | 7 | bags, electronics | Technical Regulation on plastic and biodegradable bags |  |
| IL | Middle East | 7 | bags, cups, electronics, transit | Law to Reduce the Use of Disposable Carrier Bags 5776-2016, s.3 thin-b | https://main.knesset.gov.il/ |
| IS | Europe | 7 | bags, cups, electronics, transit | Plastic carrier bag ban at points of sale |  |
| JM | Latin America | 7 | bags, cups | NRCA (Plastic Packaging Materials Prohibition) Order, 2018 and Trade ( |  |
| JO | Middle East | 7 | bags, cups, electronics, transit | Regulation No. 45 of 2017 on biodegradable plastic shopping bags |  |
| KH | Asia | 7 | bags, electronics | Sub-Decree on Plastic Bag Management |  |
| KZ | Asia | 7 | bags, cups, electronics, transit | Extended producer (importer) obligations (ROP) product list | https://adilet.zan.kz/, https://adilet.zan.kz |
| MN | Asia | 7 | bags | Government Resolution 189 banning single-use synthetic film bags | https://legalinfo.mn/ |
| MW | Africa | 7 | bags, transit | Environment Management (Plastics) Regulations, 2015 |  |
| NG | Africa | 7 | bags, cups, electronics, transit | National Environmental (Domestic and Industrial Plastic, Rubber and Fo |  |
| NP | Asia | 7 | bags | Plastic Bag (Regulation and Control) Directive 2082 |  |
| NZ | Oceania | 7 | bags, cups, electronics | Waste Minimisation (Plastic Shopping Bags) Regulations 2018 | https://www.legislation.govt.nz (API: api.legislation.govt.nz), https://www.legislation.govt.nz |
| PA | Latin America | 7 | bags, cups | Ley 1 de 19 de enero de 2018 (reusable bags in commercial establishmen | https://www.gacetaoficial.gob.pa (Gaceta Oficial Digital) |
| PG | Oceania | 7 | bags | PNG ban on non-biodegradable plastic shopping bags |  |
| PY | Latin America | 7 | bags | Ley 5414/2015 (reduction of polyethylene use) and Decreto 5537/2016 | https://www.bacn.gov.py (Leyes Paraguayas) |
| QA | Middle East | 7 | bags | Minister of Municipality Decision 143/2022 on controls for plastic bag |  |
| SA | Middle East | 7 | bags, cups, electronics | SASO degradable-plastic logo |  |
| SG | Asia | 7 | bags, cups, electronics | Disposable carrier bag charge |  |
| TN | Africa | 7 | bags, transit | Décret gouvernemental fixant les types de sacs en plastique interdits  |  |
| TT | Latin America | 7 | cups | Import ban on finished expanded polystyrene (EPS) food and beverage co |  |
| UA | Europe | 7 | bags | Law 1489-IX on restricting plastic bags: thin and oxo bag ban |  |
| UG | Africa | 7 | bags, cups, electronics, transit | National Environment Act 2019 s.76(1) (kaveera ban) | https://ulii.org |
| VU | Oceania | 7 | bags, cups | Waste Management Regulations Order No. 15 of 2018: single use plastic  |  |
| WS | Oceania | 7 | bags, cups | Waste (Plastic Bag) Management Regulation 2018 |  |
| ZW | Africa | 7 | bags, cups, transit | Environmental Management (Plastic Packaging and Plastic Bottles) Regul |  |
| PK | Asia | 6 | bags, cups | Sindh ban on plastic shopping bags |  |
| US-AZ | North America | 6 | bags, cups | Auxiliary container preemption (cities and towns) |  |
| US-ND | North America | 6 | bags, cups | Prohibition on political subdivision ordinances regulating auxiliary c |  |
| MM | Asia | 5 | bags | Yangon polythene bag ban |  |

## Gaps in regions prod already holds: 68 jurisdictions (below the blocking score)

| Jurisdiction | Top score | Dives | Strongest rule found |
|---|---|---|---|
| BE | 7 | electronics | Regional WEEE take-back obligation (Recupel) |
| BG | 7 | electronics, transit | WEEE Ordinance |
| BR | 7 | bags, electronics | Rio de Janeiro state Lei 5.502/2009 as amended by Lei 8.006/2018 |
| CA | 7 | bags, cups | Single-use Plastics Prohibition Regulations: checkout bags |
| CA-ON | 7 | bags, cups | Proposed RRCEA and Blue Box changes (Bill 140, Building Ontario Faster Act, 2026 |
| CL | 7 | bags, cups | Ley 21.100 (prohibits delivery of plastic commerce bags) |
| CN | 7 | cups, electronics, transit | Opinions on Further Strengthening Plastic Pollution Control: foam tableware ban |
| CO | 7 | electronics | Retailer take-back (Decreto 1076/2015 art. 2.2.7A.2.2; Res. 0851/2022 Art. 23) |
| CY | 7 | electronics | WEEE Regulations 2015 |
| EC | 7 | electronics | Instructivo REP para RAEE de origen doméstico |
| EU | 7 | cups | SUP Directive ban on EPS cups |
| FI | 7 | bags | Plastic carrier bag reporting |
| FR | 7 | electronics | DEEE EPR scheme |
| KR | 7 | cups | In-store single-use cup restriction (1회용품 사용억제) |
| LT | 7 | bags, electronics | Packaging Law: no free lightweight plastic bags |
| LU | 7 | bags | No free bags of any material (2025 step) |
| MT | 7 | bags, electronics | Restrictions on Placing on the Market of Plastic Carrier Bags Regulations |
| MX | 7 | electronics, transit | NOM-161 special-handling waste management plans (technological waste) |
| PE | 7 | electronics | Régimen Especial de Gestión y Manejo de RAEE |
| PH | 7 | bags, cups, electronics | Extended Producer Responsibility Act: plastic bags |
| RO | 7 | bags, electronics | Law 249/2015 art. 5(3)-(4): thin bags with handles |
| RW | 7 | electronics | Regulation Governing E-waste Management in Rwanda |
| SI | 7 | cups, electronics | Decree banning certain single-use plastic products |
| SK | 7 | bags | Plastic bags only for payment at cost or more |
| TH | 7 | bags, cups | National parks ban on single-use plastics |
| TW | 7 | bags, cups | Own-cup (自備杯) price difference |
| US-CA | 7 | bags | Recycled paper bag minimum price |
| US-CO | 7 | electronics | Electronic Recycling Jobs Act landfill ban |
| US-MA | 7 | bags, electronics, transit | MassDEP waste ban: cathode ray tubes |
| US-MN | 7 | bags, cups, transit | Packaging Waste and Cost Reduction Act: reuse rate requirements |
| US-NC | 7 | bags, cups, electronics, transit | NC Electronics Management Program - computer equipment |
| US-NH | 7 | electronics | Landfill and incinerator ban on electronic devices |
| US-NJ | 7 | bags | Single-use plastic carryout bag ban |
| US-NY | 7 | bags | Bag Waste Reduction Act |
| US-OR | 7 | electronics | Right to repair consumer electronic equipment (SB 1596) |
| US-SC | 7 | electronics | Covered device landfill ban |
| US-VT | 7 | transit | Vermont landfill disposal ban on wood waste (Universal Recycling, Act 148) |
| US-WA | 7 | cups, electronics | Expanded polystyrene food service products ban |
| US-WI | 7 | bags, cups, electronics | E-Cycle Wisconsin (Electronic waste recycling) |
| UY | 7 | electronics | Reglamento para la Gestión Integral de RAEE |
| ZM | 7 | bags | Environmental Management (Extended Producer Responsibility) Regulations, 2018 -  |
| CH | 6 | bags | Geneva: no free plastic bags at checkout |
| HR | 6 | electronics | EEE management fee to FZOEU |
| ID | 6 | bags, cups, transit | Draft Ministerial Regulation on Waste Reduction Procedures by Producers (replace |
| MY | 6 | bags, cups | Federal Territories petroleum-based plastic bag ban and 20 sen charge |
| US-AR | 6 | bags, cups | Auxiliary container preemption |
| US-DE | 6 | bags | Plastic carryout bag ban |
| US-FL | 6 | bags, cups | Retail bags report moratorium (de facto preemption) |
| US-HI | 6 | bags, cups | Honolulu bag charge |
| US-IA | 6 | bags, cups | County home-rule limit on consumer merchandise containers |
| US-ID | 6 | bags, cups | Regulation of auxiliary containers |
| US-IN | 6 | bags, cups | Regulation of reusable or disposable auxiliary containers prohibited |
| US-MD | 6 | bags | Montgomery County bag tax |
| US-MI | 6 | bags, cups | Regulation of Auxiliary Containers Act |
| US-MO | 6 | bags | Bag ban/fee/tax preemption |
| US-MS | 6 | bags, cups | Local container ordinance preemption |
| US-MT | 6 | bags, cups | Statewide uniformity for auxiliary container regulations |
| US-NE | 6 | bags, cups | Local container regulation prohibited |
| US-OH | 6 | bags, cups | Auxiliary container tax/fee preemption |
| US-OK | 6 | bags, cups | Auxiliary container ordinance restriction |
| US-SD | 6 | bags, cups | State preemption of container laws |
| US-TN | 6 | bags, cups | Auxiliary container preemption |
| US-TX | 6 | bags, cups | Local restriction on sale or use of container or package |
| US-VA | 6 | bags | Local disposable plastic bag tax |
| US-WV | 6 | bags, cups | Local ordinance requirements for auxiliary containers |
| VN | 6 | cups | Waste treatment support contribution on single-use plastic products |
| US-IL | 5 | bags | Chicago Checkout Bag Tax |
| US-UT | 5 | electronics | Disposal of Electronic Waste Program (manufacturer reporting and education) |
