# TEPSLF — guidance scope, payment-credit separation and form vintage

Reviewed December 21, 2026 (US Central). Historical/currently indexed guidance reconciliation, not a newly issued rule, newly observed borrower error or newly dated notice. Parent faec72a38ea9b33c62701dad299d18d1a59f357f. Extends [December 7 SAVE notice and PSLF bridge](2026-12-07-save-notice-pslf-remedy-bridge.md), [form clearance](2026-12-08-pslf-form-clearance-finality.md) and [counter correction](2026-12-15-pslf-counter-correction-performance-gates.md). The Tiered Standard exclusion itself was already established; do not count it twice.

## Source reconciliation

- [FSA PSLF / TEPSLF page](https://studentaid.gov/manage-loans/forgiveness-cancellation/public-service?os=vpkn75tqhopmkpsxtq), repayment plans section: the indexed rendering lists Graduated, Extended, consolidation Standard and Tiered Standard among plans not qualifying for PSLF, then gives a collective TEPSLF qualification statement followed immediately by an express Tiered Standard exclusion. Read the express exception as limiting the collective wording, not as authorizing TEPSLF credit. Direct retrieval returned a JavaScript shell. Page publication/update and first availability, exact live rendering and source bytes not recovered.
- [Edfinancial repayment options](https://edfinancial.studentaid.gov/lower-payment-options), Tiered Standard section, independently retrieved: express exclusion from both PSLF and TEPSLF. [FSA Big Updates](https://studentaid.gov/announcements-events/big-updates), repayment transition section, separately describes new-loan entry into repayment, default Tiered Standard assignment where no selection is made, RAP loan-level eligibility and Parent PLUS exclusion. A transition instruction is not a dated notice to an actual borrower.
- [May 1 final rule, 91 FR 23768](https://www.federalregister.gov/d/2026-08556), p. 23835, PSLF discussion: ED declined a proposed proactive warning and referred borrowers to StudentAid.gov guidance; it separately explains Tiered Standard does not qualify for PSLF. Rule publication May 1, 2026, relevant changes effective July 1; not a claim that today's indexed wording was published on either date. Under 34 CFR 685.209(k)(8)(i)(C)(2), qualifying Tiered Standard payments can count toward RAP's distinct IDR cancellation clock, subject to its conditions including final payment under RAP and 360 qualifying payments. Do not import that predicate into PSLF/TEPSLF or infer RAP eligibility for Parent PLUS.

## Form retrieval provenance

[FSA PSLF/TEPSLF application PDF](https://studentaid.gov/sites/default/files/public-service-application-for-forgiveness.pdf), text extraction p. 1 displayed expiration Jan 31, 2027; rendered p. 1 displayed Dec 31, 2026. Text p. 15 separately describes the TEPSLF payment-plan limitation and RAP context. The rendered and text retrievals cannot be established as identical bytes or one contemporaneous version. [OIRA ICR 202607-1845-004](https://www.reginfo.gov/public/do/PRAViewICR?ref_nbr=202607-1845-004), OMB 1845-0110, July 10 conclusion, Jan 31, 2027 expiration, supports the later expiration vintage; current complete clearance history unavailable. No inference of two simultaneously published versions, invalid form, agency error, or new clearance. Preserve both observations, do not merge the rendered and extracted pages; recover actual dated PDF bytes and matching form history before quoting a composite.

## Conditional impact and reproducible fixture

The following is a literal group-reading sensitivity, not an actual eligibility engine, payment count or estimate of incidence. Consolidation Standard here labels the nonqualifying Standard consolidation-plan category as displayed; not the qualifying 10-year Standard plan. Other TEPSLF criteria, qualifying employment and actual payment history are held outside the illustration.

```js
const plans=["Graduated","Extended","Consolidation Standard","Tiered Standard"];
const generic=p=>plans.includes(p);
const qualified=p=>generic(p)&&p!=="Tiered Standard";
const checks=[plans.filter(generic).length===4,
 plans.filter(qualified).length===3,
 plans.filter(p=>generic(p)!==qualified(p)).length===1,
 !qualified("Tiered Standard"),
 119+Number(qualified("Tiered Standard"))===119,
 119+Number(generic("Tiered Standard"))===120];
if(!checks.every(Boolean))throw Error("fixture");
```

Six deterministic assertions passed. The one-month difference in the hypothetical counter is not a measured injury or a lost month; the earlier 119 months are assumed valid for this example. The explicit exclusion resolves the scope as a reading matter, but the group sentence makes notice design material at plan selection. Actual notices, delivery, selection, authorized effective dates, account transitions, employer qualification, counts, corrections, appeal and discharge remain unknown. No inferred security exposure, amount, scienter, reliance, purchase/sale or loss causation.

HPK–GER nonmonetization, HM87 pp.312–313 / JM76 Figs.2/4: preserve entitlement → dated notice and authorized transition → actual payment and separate program-specific count → beneficiary, liability bearer and correction. GH83/Î_N capitalization separate; lawful claims, market claims and operational payments remain distinct. Preserve θ uncertainty, γ allocation, rights-first Delta Bingo and Round 7 ATM/no-backdating. No facility or CUSIP assigned. Next gate: versioned guidance with explicit scope, matching form bytes, dated servicer notices and tested count routing; ED/FSA program and OIG control oversight distinct from adjudication. No external action or personal data.

## Coverage

README, major answers/corrections, full recursive evidence inventory, related evidence, recent main commits and spot files inspected. Fresh targeted searches of federal courts (Havens, Missouri section 1082, cert and professional-degree matters), DOJ/SG, ED/FSA, OIG/GAO, SEC and borrower organizations, and Kansas, Missouri, Nebraska, Arkansas, Iowa and South Carolina government sources did not recover a further urgent operative development; not comprehensive live docket or state coverage. FRED DGS10 Dec 18 observation 4.98%, Dec 21 displayed release 15:17 CST, next release Dec 22; unchanged. NY Fed primary ACM page/workbook separately attempted; numeric observation and release unrecovered. December 15 OIG report body still inaccessible. No spot update, no independent monitoring settings changed, no full application test run.
