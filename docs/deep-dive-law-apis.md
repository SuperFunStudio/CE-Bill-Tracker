# Deep dives: fetch blocked law texts through the repo's own API clients

Many official portals block plain web fetches: EUR-Lex, Légifrance, legislation.act.gov.au, LegisQuébec,
retsinformation and others. The ingestion code already reaches most of them through APIs or open-data
mirrors, in `app/ingestion/foreign.py`. **Before you mark a row "unverifiable" or low confidence because a
site blocked you, check whether the country has a client below and use it.**

## How to call a client

Use the project's virtualenv. The system Python lacks the dependencies.

```bash
cd c:/Users/kenny/SignalScout
venv/Scripts/python.exe - <<'PY'
import asyncio
from app.ingestion import foreign as F
async def main():
    cls = F.FOREIGN_CLIENTS["FR"]          # registry key from the list below
    async with cls() as c:
        found = await c.discover()          # [(source_id, english_label)]: seeds + the client's search
        for sid, label in found[:20]:
            print(sid, label)
        law = await c.fetch(found[0][0])    # ForeignLaw: title, full_text, source_url, status_date
        print(law.title, law.source_url, len(law.full_text))
        i = law.full_text.find("emballage")  # print only the part you need
        print(law.full_text[max(0, i - 500): i + 2500])
asyncio.run(main())
PY
```

- Read the client's class in `foreign.py` first. Some take a specific id in `fetch()`, such as a JORFTEXT cid
  (France), an ELI path (Luxembourg, Denmark) or a FAOLEX id. Some have their own search helper, such as
  `LegifranceClient._search(phrase, "TITLE")`.
- **FAOLEX clients** (`FaolexSeedClient` subclasses) pull the text layer of
  `faolex.fao.org/docs/pdf/<prefix><id>.pdf`. FAOLEX mirrors national gazettes for many smaller countries, so
  it works for countries with no client of their own: find the FAOLEX record id, then fetch it through a FAOLEX
  client.
- **Credentials** (the Légifrance PISTE keys, the KR OC id) come from `.env` through `app.config`. Never print
  them or copy them anywhere.
- Print only the article or section you need. A whole consolidated act can run to a million characters.
- A text read through a client is an official source: cite the portal's own URL for the act.

## Clients by region (registry key and class)

- AT: `AT` (AustriaRisClient)
- AU: `AU` (AustraliaFederalClient), `AU_NSW` (AustraliaNswClient), `AU_QLD` (AustraliaQldClient), `AU_TAS` (AustraliaTasClient), `AU_ACT` (AustraliaActClient), `AU_WA` (AustraliaWaClient)
- BE: `BE_VLG` (BelgiumFlandersFaolexClient), `BE_WAL` (BelgiumWalloniaFaolexClient)
- BG: `BG` (BulgariaFaolexClient)
- BR: `BR` (BrazilPlanaltoClient), `BR_CAMARA` (BrazilCamaraClient), `BR_SENADO` (BrazilSenadoClient)
- CA: `CA` (CanadaJusticeClient), `CA_BC` (CanadaBcLawsClient), `CA_ON` (CanadaOntarioClient), `CA_MB` (CanadaManitobaClient), `CA_QC` (CanadaQuebecClient), `CA_AB` (CanadaAlbertaClient)
- CH: `CH` (SwitzerlandFedlexClient)
- CL: `CL` (ChileLeychileClient)
- CN: `CN` (ChinaFlkClient), `CN_GOV` (ChinaGovCnClient)
- CO: `CO` (ColombiaNormativaClient)
- CY: `CY` (CyprusFaolexClient)
- CZ: `CZ` (CzechiaESbirkaClient)
- DE: `DE` (GermanyGiiClient)
- DK: `DK` (DenmarkRetsinfoClient)
- EC: `EC` (EcuadorFaolexClient)
- EE: `EE` (EstoniaRiigiClient)
- ES: `ES` (SpainBoeClient)
- EU: `EU_TRIS` (EuTrisClient)
- FI: `FI` (FinlandFinlexClient)
- FR: `FR` (LegifranceClient), `FR_CODE` (LegifranceCodeClient)
- GR: `GR` (GreeceFaolexClient)
- HR: `HR` (CroatiaFaolexClient)
- HU: `HU` (HungaryFaolexClient)
- ID: `ID` (IndonesiaBpkClient)
- IE: `IE` (IrelandEisbClient)
- IN: `IN` (IndiaFaolexClient)
- IT: `IT` (ItalyNormattivaClient)
- JP: `JP` (JapanEgovClient), `JP_ORD` (JapanEgovOrdinanceClient)
- KE: `KE` (KenyaLawClient), `KE_LAWSAFRICA` (LawsAfricaKEClient)
- KR: `KR` (KoreaLawGoKrClient)
- LT: `LT` (LithuaniaESeimasClient)
- LU: `LU` (LuxembourgLegiluxClient)
- LV: `LV` (LatviaLikumiClient)
- MT: `MT` (MaltaFaolexClient)
- MW: `MW` (MalawiFaolexClient), `MW_LII` (MalawiLiiClient)
- MX: `MX` (MexicoLeyesBiblioClient)
- MY: `MY` (MalaysiaFaolexClient)
- NL: `NL` (NetherlandsBwbClient)
- NO: `NO` (NorwayLovdataClient)
- PE: `PE` (PeruGobPeClient)
- PH: `PH` (PhilippinesFaolexClient)
- PL: `PL` (PolandEliClient)
- PT: `PT` (PortugalFaolexClient)
- RO: `RO` (RomaniaFaolexClient)
- RU: `RU` (RussiaIpsClient)
- RW: `RW` (RwandaLiiClient)
- SE: `SE` (SwedenRiksdagenClient)
- SI: `SI` (SloveniaUradniClient)
- SK: `SK` (SlovakiaSlovLexClient)
- SL: `SL` (SierraLeoneLiiClient)
- TH: `TH` (ThailandFaolexClient)
- TR: `TR` (TurkiyeMevzuatClient)
- TW: `TW` (TaiwanLawMojClient)
- UK: `UK` (UKLegislationClient)
- UY: `UY` (UruguayImpoClient)
- VN: `VN` (VietnamFaolexClient)
- ZA: `ZA` (LawsAfricaZAClient)
- ZM: `ZM` (ZambiaFaolexClient), `ZM_LII` (ZambiaLiiClient)

## Tables printed as images

Many gazettes print target and fee tables as images: LeyChile, scanned FAOLEX PDFs, Boletín Oficial pages.
**An image is readable.** Don't stop at "the table is an image". Save the image to a file and open it with the
Read tool, which shows it to you like a screenshot. Then read the numbers off it.
- LeyChile XML (`obtxml?opt=7&idNorma=…`) embeds each image as base64 in
  `<aem:ArchivoBinario><aem:Nombre>…jpeg</aem:Nombre>…<aem:DataCodificada>…</aem:DataCodificada>`. Decode it
  and write the `.jpeg`.
- HTML pages: download the `<img src>`. Scanned PDFs: render the page to PNG, for example with
  `pdftoppm -png -r 150 -f N -l N`, or with PyMuPDF if it's installed.
- Give the locator as the article plus the image or page, e.g. "art. 23 table (image 1910141-3.jpeg)".

Ranked by what the dives needed: `docs/deep-dive-adapter-backlog.md` (regenerate with `scripts/deep_dive_adapter_backlog.py`).
