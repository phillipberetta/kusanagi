# SLM 2010-2: pre-funding denominator source recovery

Reviewed December 16, 2026; historical recovery, not a new distribution, trade or correction by issuer. Parent e6d0166780030d4f6c1b5dbdd333272537eb65f8. Extends and narrows the unknown denominator branch in [December 11 comparator](2026-12-11-slm-2010-2-waterfall-denominator-comparator.md); retain that record unchanged.

## Source and timing
- [October 25, 2010 monthly report, Ex.99.1](https://www.sec.gov/Archives/edgar/data/1482913/000095012310100888/w80229exv99w1.htm), accession 0000950123-10-100888, I.A, I.B, I.E, II.A–D, supplemental loan purchase account reconciliation B, XI historical activity; collection September 1–30. Full exhibit now recovered, previously excerpt only. Exact EDGAR acceptance and first availability not recovered.
- [March 25, 2019 monthly report, Ex.99.1](https://www.sec.gov/Archives/edgar/data/1482913/000114036119006680/ex99_1.htm), accession 0001140361-19-006680, I.A, January/February observations; now full exhibit rather than excerpt only.
- [November 25, 2026 monthly report, Ex.99.1](https://www.sec.gov/Archives/edgar/data/1482913/000114036126047350/ef20086399_ex99-1.htm), accession 0001140361-26-047350, I.A, September/October observations; [10-D](https://www.sec.gov/Archives/edgar/data/1482913/000114036126047350/ef20086399_10d.htm) signed December 8, exact acceptance unavailable.
- [August 18, 2010 prospectus supplement](https://www.sec.gov/Archives/edgar/data/1482913/000092963810000587/slm2010-2_424b5.htm), accession 0000929638-10-000587, pp.S-2–3, S-7–8, S-41–42, A-2. Statistical cutoff July 1, 2010 (pool $753,610,915, rounded); closing August 26; supplemental period through September 24.
- [August 26, 2010 signed master sale terms Ex.99.6](https://www.sec.gov/Archives/edgar/data/1482913/000092963810000611/exhibit99_6.htm), accession 0000929638-10-000611, definitions (B),(D),(W), §§3.2(A)–(D), 4(H)–(I), 5 and Attachments C/D. [Administration agreement Ex.99.7](https://www.sec.gov/Archives/edgar/data/1482913/000092963810000611/exhibit99_7.htm), §§2.1, 2.3(k), 2.6(d), 2.10(d), 2.11(q). No current conformed agreement or original bytes/hash.
- [Class B reoffering prospectus](https://www.sec.gov/Archives/edgar/data/1482913/000092963811000248/slm2010-2_424b5.htm), accession 0000929638-11-000248, cover March 17, 2011, S-1: retained at closing; time of sale projected March 25, 2011, not independently verified.

## Recovered denominator construction
Closing pool (2019 and 2026 I.A) $697,000,437.97 plus supplemental purchase account balance $37,680,545.75 (September 27, 2010, original report I.E) = $734,680,983.72. This is an inferred construction from two printed inputs, not an explicitly labeled denominator. It lies inside the previously inferred interval and reproduces ALL FIVE subsequent published factors to nine decimals:
| Asset observation | Pool USD | Printed factor |
|---|---:|---:|
| 2010-09-30 | 723,644,453.11 | 0.984977792 |
| 2019-01-31 | 244,407,526.04 | 0.332671638 |
| 2019-02-28 | 240,747,792.46 | 0.327690246 |
| 2026-09-30 | 95,405,661.25 | 0.129859985 |
| 2026-10-31 | 95,084,477.80 | 0.129422811 |

The earlier August 31, 2010 printed factor 0.990679510 is a separate vintage; its calculation denominator remains unresolved. The July 1 statistical pool, August 26 closing pool, supplemental account cash, actual supplemental loan balances, and class-specific note factors remain distinct. No error inferred from previously unidentified denominator.

## Account and contract comparison
2010 report supplemental cash balance $37,680,545.75 minus purchases $37,259,744.34 and transfer to collection $420,801.41 equals printed (0.00). Separately XI prints principal purchases ($36,727,013.99) and interest purchases ($725,151.80), summed magnitudes $37,452,165.79. These exceed the cash purchase line by $192,421.45. The executed master terms definition (D) and prospectus set additional purchase price at principal plus accrued interest to be capitalized; comparison is conditional on same loans, same cutoff, and identical interest definitions. Do NOT infer a discount, overpayment, breach, or loss: dated bills of sale, transmittals, netting, subservicer adjustments, bank wires and reconciliation are missing. Section 3.2(B) requires receipt of executed agreement and payment before consummation, effective as of bill of sale; §3.2(C) requires immediately available wire funds on bill date (separate substitution branch). §3.2(D) assigns subsidy/SAP and rebate liability by subsequent cutoff. Attachment C/D are uncompleted forms, not evidence of individual sales; D authorizes assignment notice to guarantors in lieu of OE 1074. Administration agreement separates pre-funding excess returned to depositor after subservicer data from unused end-period funds transferred to collection; cannot conflate beneficiaries.

September principal roll-forward $672,620,566.76 minus collections $5,212,489.96 plus noncash offset $1,638,209.27 plus purchased principal $36,727,013.99 = $705,773,300.06. The original report separately identifies $6,480.12 other adjustments offsetting $1,644,689.39 gross capitalization. This supports an alternative to interpreting a gross-to-net gap as loss; does not allocate the 2026 $4,973.55 residual. Pending interest $17,871,153.05 added to principal gives reported pool.

CUSIPs A 78446AAA3, B 78446AAB1; current trustee/depositor roles from 2026 exhibit, historical seller SLM Funding and BNY Mellon Trust Company in distinct interim/eligible capacities. Class B reoffering face $22,379,000, offer price 82%, underwriting discount 0.25%, expected net $18,294,832.50 before expenses, not actual transaction proceeds or current price. Notes not guaranteed by government, separate from loan insurance/guaranty.

## Deterministic reproduction
```js
const d=69700043797+3768054575;
const rows=[[72364445311,.984977792],[24440752604,.332671638],
[24074779246,.327690246],[9540566125,.129859985],[9508447780,.129422811]];
const checks=[d===73468098372,3768054575-3725974434-42080141===0,
3672701399+72515180-3725974434===19242145,
67262056676-521248996+163820927+3672701399===70577330006,
70577330006+1787115305===72364445311,164468939-648012===163820927,
2237900000*8175/10000===1829483250,
...rows.map(([p,f])=>(p/d).toFixed(9)===f.toFixed(9))];
if(!checks.every(Boolean))throw Error("reconciliation");
```
12 assertions passed (integer cents; factor rounding to nine decimals). HPK–GER/HM87/JM76: authorization, executed sale, effective cutoff, notice, payment and reported balance distinct. GH83/Î_N: preserve gross/net noncash and purchased interest, no double count. Delta Bingo/Round 7: no backdating, no presumed borrower injury, no trade inference. Materiality requires reconciliation and actual disclosure vintage, no finding of scienter, standing, reliance or loss causation. Missing: exact factor methodology, August factor, completed sale schedules and bank wires, downstream guarantor notification and actual entitlement. SEC disclosure review and ED/FSA guarantee oversight distinct.

DGS10 unchanged on separate source check; ACM daily workbook inaccessible on separate retrieval. Spot unchanged. Targeted judicial/agency/issuer/advocacy and six-state searches incomplete, no newly verified urgent operative development. No external action.
