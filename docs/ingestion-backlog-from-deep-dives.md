# Ingestion backlog from deep dives (2026-12-09)

Rules the product deep dives found that prod lacks, but that don't block a page. They seed the next ingestion round. Built by `scripts/deep_dive_backlog.py` from the saved sweeps; see docs/deep-dive-process.md.

## New-region candidates: 64 jurisdictions prod doesn't hold

| Jurisdiction | Continent | Top score | Dives | Strongest rule found | Official feed |
|---|---|---|---|---|---|
| MD | Europe | 9 | cups, transit | Packaging tax (taxa pe ambalaje), Law on payment for environmental pol |  |
| BY | Europe | 8 | cups, transit | Payment for organising collection of waste of plastic tableware (EPR) |  |
| CA-AB | North America | 8 | cups | Circular Materials Alberta fee: Expanded Polystyrene - Food Packaging | https://knowledge.werecycle.ca/@api/deki/files/6703/2027-Circular-Materials-National-Provincial-Material-FeeRate_v2s.xlsx |
| CA-MB | North America | 8 | cups | MMSM (2026) / Recycle Manitoba (2027) fee: Expanded Polystyrene - Food | https://knowledge.werecycle.ca/@api/deki/files/6703/2027-Circular-Materials-National-Provincial-Material-FeeRate_v2s.xlsx |
| CA-NB | North America | 8 | cups | Circular Materials New Brunswick fee: Expanded Polystyrene - Food Pack | https://knowledge.werecycle.ca/@api/deki/files/6703/2027-Circular-Materials-National-Provincial-Material-FeeRate_v2s.xlsx |
| CA-NS | North America | 8 | cups | Circular Materials Nova Scotia fee: Expanded Polystyrene - Food Packag | https://knowledge.werecycle.ca/@api/deki/files/6703/2027-Circular-Materials-National-Provincial-Material-FeeRate_v2s.xlsx |
| CA-SK | North America | 8 | cups | SK Recycles (formerly MMSW) fee: Expanded Polystyrene - Food Packaging | https://knowledge.werecycle.ca/@api/deki/files/6703/2027-Circular-Materials-National-Provincial-Material-FeeRate_v2s.xlsx |
| DO | Latin America | 8 | cups | Ley 98-25, art. 27 párrafo I (sales ban on uncertified foam) |  |
| GH | Africa | 8 | cups, transit | Ban on polystyrene (Styrofoam) foam products |  |
| ME | Europe | 8 | cups, transit | Law on Waste Management 2024: SUP EPR incl. cups |  |
| MK | Europe | 8 | cups, transit | Pakomak packaging EPR tariff 2027 - other metal (Останат метал) |  |
| MU | Africa | 8 | cups | Environment (Control of Single Use Plastic Products) Regulations 2020 |  |
| ZA | Africa | 8 | cups, transit | EPR Scheme for Paper, Packaging and Some Single Use Products (Section  |  |
| AE | Middle East | 7 | cups | Ministerial Resolution 380/2022 on regulating single-use products in S |  |
| AU-ACT | Oceania | 7 | cups, transit | ACT ban on EPS food and beverage containers |  |
| AU-NSW | Oceania | 7 | cups, transit | Plastic Reduction and Circular Economy Act 2021 (NSW): EPS food servic | https://legislation.nsw.gov.au/view/whole/xml/ |
| AU-QLD | Oceania | 7 | cups, transit | Queensland single-use plastic items ban: EPS takeaway cups |  |
| AU-SA | Oceania | 7 | cups, transit | SA ban on EPS cups |  |
| AU-VIC | Oceania | 7 | cups, transit | Victoria single-use plastics ban: EPS drink containers |  |
| AU-WA | Oceania | 7 | cups, transit | WA Plan for Plastics Stage 1: plastic cold cups |  |
| BA | Europe | 7 | cups, transit | FBiH Environmental Fund packaging fee - plastic (plastika) |  |
| BB | Latin America | 7 | cups | Control of Disposable Plastics Act, 2019 |  |
| BH | Middle East | 7 | cups | Ban on plastic water containers and cups under 200 ml |  |
| BS | Latin America | 7 | cups | Environmental Protection (Control of Plastic Pollution) Act, 2019 |  |
| BZ | Latin America | 7 | cups | Environmental Protection (Pollution from Plastics) Regulations, 2020 |  |
| CA-QC | North America | 7 | cups, transit | ÉEQ PFP 2026: Polystyrène expansé alimentaire / PS non expansé / PLA ( |  |
| CM | Africa | 7 | cups, transit | Arrêté conjoint réglementant les emballages non biodégradables |  |
| CR | Latin America | 7 | cups, transit | Ley para la prohibición del poliestireno expandido (adds art. 42 bis t |  |
| DZ | Africa | 7 | transit | Décret exécutif n° 02-372 relatif aux déchets d'emballages |  |
| ET | Africa | 7 | cups | Solid Waste Management and Disposal Proclamation |  |
| FJ | Oceania | 7 | cups | Environment Management (Amendment) Act 2020 - s.45B polystyrene produc |  |
| IS | Europe | 7 | cups, transit | Recycling fee (úrvinnslugjald) on single-use plastic products |  |
| JM | Latin America | 7 | cups | NRCA (Plastic Packaging Materials Prohibition) Order, 2018 and Trade ( |  |
| JO | Middle East | 7 | cups, transit | Instructions implementing the national EPR mechanism for packaging was |  |
| KZ | Asia | 7 | cups, transit | Extended producer (importer) obligations (ROP): list of covered produc |  |
| LK | Asia | 7 | cups | National Environmental Act order banning single-use plastic items |  |
| MA | Africa | 7 | cups, transit | Taxe écologique sur la plasturgie (écotaxe plastique) |  |
| MW | Africa | 7 | transit | Environment Management (Plastics) Regulations 2015 |  |
| MZ | Africa | 7 | cups, transit | Taxa Ambiental sobre Embalagem (TAE) |  |
| NG | Africa | 7 | cups, transit | National Environmental (Domestic and Industrial Plastic, Rubber and Fo |  |
| NZ | Oceania | 7 | cups | NZ plastic phase-out Stage 1: polystyrene takeaway food and beverage p |  |
| RS | Europe | 7 | cups, transit | Serbia packaging fee (naknada za ambalazu) - PET (NRp PET) |  |
| SA | Middle East | 7 | cups | SASO Technical Regulation for Degradable Plastic Products |  |
| SC | Africa | 7 | cups | Environment Protection (Restriction on Importation, Distribution and S |  |
| SN | Africa | 7 | cups, transit | Loi relative à la prévention et à la réduction de l'incidence sur l'en |  |
| TN | Africa | 7 | transit | Taxe pour la protection de l'environnement (TPE) |  |
| TT | Latin America | 7 | cups | Import ban on finished expanded polystyrene (EPS) food and beverage co |  |
| UG | Africa | 7 | cups, transit | Plastics producer duties (NEA 2019 s.76(3); Waste Regs 2020 reg. 39) |  |
| VU | Oceania | 7 | cups | Waste Management Act 2014 single-use plastics ban, phase 2 (disposable |  |
| WS | Oceania | 7 | cups | Waste Management (Plastic Bag) Regulation 2018, styrofoam stage |  |
| ZW | Africa | 7 | cups, transit | Environmental Management (Prohibition and Control of Expanded Polystyr |  |
| AL | Europe | 6 | cups, transit | DCM 177/2012 on packaging and packaging waste (cups listed as packagin |  |
| AR | Latin America | 6 | cups, transit | Minimum-standards law on empty agrochemical (fitosanitario) containers |  |
| AU-TAS | Oceania | 6 | cups, transit | Tasmania implementation of UPM NEPM |  |
| BD | Asia | 6 | cups, transit | Extended Producer Responsibility Guidelines for Plastic Waste Manageme |  |
| BO | Latin America | 6 | cups, transit | Regimen de Responsabilidad Extendida del Productor (REP) |  |
| IL | Middle East | 6 | cups, transit | Packaging Law (Law for the Regulation of the Handling of Packaging, 57 |  |
| PA | Latin America | 6 | cups | Resolución DM-0496-2025 (single-use plastics in protected areas) |  |
| SG | Asia | 6 | cups | Mandatory Packaging Reporting |  |
| US-AZ | North America | 6 | cups | Auxiliary container preemption (cities and towns) |  |
| AU-NT | Oceania | 5 | cups | City of Darwin Plastic Wise |  |
| EG | Africa | 5 | cups | Red Sea Governorate ban on single-use plastics |  |
| NP | Asia | 5 | cups | Madi Rural Municipality ban on single-use plastic items |  |
| PK | Asia | 5 | cups | Single-Use Plastics (Prohibition) Regulations 2023 (Islamabad Capital  |  |

## Gaps in regions prod already holds: 24 jurisdictions (below the blocking score)

| Jurisdiction | Top score | Dives | Strongest rule found |
|---|---|---|---|
| BG | 7 | transit | Packaging EPR: recovery organisation or product fee |
| CL | 7 | cups | DS 12/2020 household packaging targets |
| CN | 7 | cups, transit | Opinions on Further Strengthening Plastic Pollution Control |
| CO | 7 | cups | Law 2232 art. 11 single-use plastics labeling regulation |
| MX | 7 | cups, transit | Aguascalientes: Ley de Protección Ambiental para el Estado de Aguascalientes — b |
| PT | 7 | cups | Single-use plastics decree |
| RO | 7 | cups | Packaging EPR |
| TW | 7 | cups | Restrictions on single-use beverage cups |
| US-MA | 7 | transit | MassDEP waste disposal ban: clean wood |
| US-NC | 7 | cups, transit | Landfill ban on wooden pallets |
| US-VT | 7 | transit | Vermont landfill disposal ban on wood waste (Universal Recycling, Act 148) |
| US-WA | 7 | cups | Expanded polystyrene food service products ban |
| ID | 6 | cups, transit | Draft Ministerial Regulation on Waste Reduction Procedures by Producers (replace |
| TH | 6 | cups | DNP notification banning foam and single-use plastic in national parks |
| US-FL | 6 | cups | Polystyrene regulation preempted to the state |
| US-IA | 6 | cups | Consumer merchandise / container preemption (counties; cities under §364.3(3)(c) |
| US-ID | 6 | cups | Auxiliary container preemption |
| US-IN | 6 | cups | Auxiliary container preemption |
| US-MI | 6 | cups | Auxiliary container preemption |
| US-MN | 6 | cups, transit | Bag-ban preemption (bags only) |
| US-TX | 6 | cups | Local restriction on containers/packages preempted |
| US-WI | 6 | cups | Auxiliary container preemption |
| VN | 6 | cups | Waste treatment support contribution on single-use plastic products |
| MY | 5 | cups | Selangor polystyrene food container ban |
