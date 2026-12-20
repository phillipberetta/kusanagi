# SLM 2003-1 — GSE defeasance perimeter and pre-merger negative controls

Reviewed 2026-12-19; historical recovery, not a new dissolution, correction or payment. Parent 182f55f39b2d02fa7a77ecc24e1434718f560e63. Supplements [2019 guarantor reconciliation](2026-12-19-slm-2003-1-2019-guarantor-vintage-reconciliation.md) and [early capitalization](2026-12-19-slm-2003-1-early-capitalization-cash-perimeters.md). Class A-5C CUSIP 78442GFM3 per preceding record; no new pricing.

## Dates and separate liabilities

- [Treasury JS-2173](https://home.treasury.gov/news/press-releases/js2173), published and event December 29, 2004, confirms federal charter termination and Treasury's sufficiency determination for the GSE's outstanding debt. [SLM announcement](https://www.sec.gov/Archives/edgar/data/1032033/000095013305000010/w69682bexv99w1.htm), dated December 29, corroborates. [SLM FY2004 Form 10-K](https://www.sec.gov/Archives/edgar/data/1032033/000095013305001066/w05293e10vk.htm), accession 0000950133-05-001066, filed March 16, 2005 (per later SLMA exhibit), Note 21 F-74: Master Defeasance Trust Agreement dated December 29, with FRBNY as trustee/fiscal agent, Treasury collateral, historical SFAS 140 debt-extinguishment/QSPE treatment. Note on investments also reports $1.5bn securities purchased for this trust settled December 29. This is not collateral of SLM 2003-1.
- [SLMA separate financial statements](https://www.sec.gov/Archives/edgar/data/1032033/000104746905012718/a2156964zex-99_1.htm), accession 0001047469-05-012718, Exhibit 99.1, Note 1, January 1–December 29, 2004: recognized $214m loss on repurchase and defeasance of $3bn GSE debt. Parent FY2004 Note 21 reports $221m on the same described debt amount, year ended December 31. $7m difference is an entity/period reconciliation requirement, not an additional loss to aggregate, and not a proven misstatement. Exact exhibit filing timestamp and bridge entries unrecovered. No assumption that $1.5bn settled securities and $3bn repurchased/defeased debt are additive.
- [2018-03-05 8-K](https://www.sec.gov/Archives/edgar/data/1321778/000114036118011970/form8k.htm) and [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000114036118011970/ex99_1.htm), accession 0001140361-18-011970, cutoff January 31, Annex A-1: reports dissolution December 31, 2004 and assumption of all obligations by Navient Credit Finance Corporation. [2018-09-05 8-K](https://www.sec.gov/Archives/edgar/data/1321778/000114036118037814/form8k.htm) and [Exhibit 99.1](https://www.sec.gov/Archives/edgar/data/1321778/000114036118037814/ex99_1.htm), accession 0001140361-18-037814, cutoff July 31, A-1: same December 31 date, but historical name SLM Education Credit Finance Corporation. [May 2, 2014 8-K](https://www.sec.gov/Archives/edgar/data/1179550/000092963814000442/a60130_form8k.htm), accession 0000929638-14-000442, Item 8.01, establishes same seller renamed effective May 2, 2014. [2014 prospectus](https://www.sec.gov/Archives/edgar/data/1613763/000092963814000669/a63063_424b5.htm), The Sellers, corroborates. Names alone do not establish different obligors. [2022 exhibit](https://www.sec.gov/Archives/edgar/data/1321778/000091412122004139/sl58137383-ex99_1.htm), October 31 cutoff A-1, retains December 31 wording. Treasury and contemporaneous financials support December 29 for GSE dissolution; preserve reported December 31 and distinguish possible accounting cutoff. Executed seller assumption/novation and scope not recovered. Do not extrapolate the all-obligations language to defeased GSE debt or infer blanket Treasury support of the SLABS.

## Two 2018 pre-merger controls

Original Annex A-2, A-6 and A-12 in the two 2018 exhibits above. USD; table-row sums versus headline:
| Cutoff | Headline | Guaranty difference | Payment-status difference | Interest to be capitalized (included in headline) |
|---|---:|---:|---:|---:|
| Jan 31 | 546624205 | 0 | 0 | 2142195 |
| Jul 31 | 515889824 | -1 | -1 | 2342329 |

USAF + NELA printed balances $283,794,244 and $268,176,644, respectively (51.9% and 52.0% of pool rounded). Both tables substantially reconcile prior to merger; this is a negative control for the 2019 mixed-vintage hypothesis, not a complete 2018 survey. [Ascendium history](https://www.ascendiumeducation.org/who-we-are/our-history) independently corroborates the 2017 grouping and 2018 formation, not individual guarantee assignments. Accrued interest intended for capitalization increased $200,134 between snapshots while total collateral fell; this is neither cumulative capitalization nor actual borrower payment. Original tape, realized capitalization, final remarketing, trade and settlement unknown.

```python
a=[22246326,977336,27985998,19898153,20593669,2133612,7259479,11288060,5748008,28702837,16251271,13179297,56140671,46676515,267542973]
b=[20831863,913540,26437467,18552819,19580515,2041335,6879719,10627688,5426183,26809670,15003254,12373271,53726679,43512430,253173390]
assert sum(a)==546624205
assert sum(b)==515889823
assert sum([22719629,57054979,16256018,17786666,18789463,414017450])==546624205
assert sum([20966651,51120127,13180020,14470849,17444184,398707992])==515889823
assert 2342329-2142195==200134
assert 221-214==7
from datetime import date
assert (date(2004,12,31)-date(2004,12,29)).days==2
assert 72023913+474600292==546624205
assert 67786610+448103214==515889824
```
Nine equivalent deterministic assertions passed. No application code or test suite changed. Source-byte hashes, exact EDGAR acceptance/first availability, signed Treasury determination and trust agreement not recovered.

## Evidence gate and coverage

Preserve HPK–GER, HM87/JM76, GH83 Î_N, Delta Bingo and Round 7 no backdating. Borrower statutory rights → actual authorized posting → trust/guarantee agreement → asset-specific security claim; separate corporate succession, GSE defeasance, FFEL reinsurance, trustee cash and actual remedy. Treasury/FRBNY historical debt records and SEC disclosure review distinct from Delaware contractual recourse. No attribution of scienter, standing, purchase/sale, reliance, loss causation, unlawful collection or inferred risk weight. Next recover executed assumption, defeasance schedule/CUSIPs, entity/period accounting bridge and same-cutoff trustee tapes.

Targeted public searches of court, FSA, SEC, state and oversight lanes did not establish a new urgent operative disposition. [AANP docket reproduction](https://dockets.justia.com/docket/district-of-columbia/dcdce/1:2026cv01780/292690) still last retrieved November 12, December 18 reply not recovered; direct appellate and six-state enforcement coverage incomplete. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) unchanged (Dec 17 observation 4.99%, Dec 18 update 15:16 CST, next release Dec 21); [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) independently checked, primary workbook inaccessible, no numeric vintage recovered. No spot or independent monitoring change.
