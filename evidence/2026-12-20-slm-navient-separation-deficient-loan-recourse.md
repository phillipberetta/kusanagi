# SLM–Navient separation: deficient-loan purchase and indemnification perimeters

Historical recovery, reviewed 2026-12-20; parent b95e6d3553829d54e0b6b8a9aba89d5e9e553b2e. Extends the trust-specific [cure-clock record](2026-12-13-slm-2003-1-cure-clock-recourse.md) and [successor identity record](2026-12-18-navient-successor-identity-aup-governance.md) without attributing this corporate agreement to any particular trust.

## Source and chronology

- [Execution copy, Navient Exhibit 2.1](https://www.sec.gov/Archives/edgar/data/1593538/000119312514180430/d719411dex21.htm), CIK 1593538, accession 0001193125-14-180430, dated April 28, 2014. Article I definitions; §§2.3(a)(ii), 4.2(e)–(f), 4.4, 10.5. [Independent host reproduction](https://contracts.justia.com/companies/navient-corp-932/contract/444154/) confirms the purchase and capital-support clauses. Host duplication is text corroboration, not independent proof of performance.
- [SLM 8-K](https://www.sec.gov/Archives/edgar/data/1032033/000119312514180442/d719399d8k.htm), accession 0001193125-14-180442, Item 1.01, reports April 30 separation following the April 28 agreement; report dated May 2. Exact acceptance timestamps, first availability and original source-byte fingerprints unrecovered. 
- [SLM 2023 Form 10-K](https://www.sec.gov/Archives/edgar/data/1032033/000162828024006382/slm-20231231.htm), accession 0001628280-24-006382, pp.81 and F-74–75, Note 18, states April 30, 2017 notice cutoff and describes servicing agreement term through December 31, 2026. [2025 Form 10-K](https://www.sec.gov/Archives/edgar/data/1032033/000103203326000011/slm-20251231.htm), accession 0001032033-26-000011, Item 1A, Risks Related to Spin-Off, retains general indemnification and counterparty credit risk disclosure. Current renewal, termination, or amendment not established; the historical term date is a verification lead, not a verified current deadline.

## Distinct contractual remedies

§4.2(f) addresses loans owned in the BankCo asset perimeter at separation, whose customary sale or financing (including securitization) is impaired by deficient pre-separation origination, servicing, collection or operations. If Navient receives sufficiently detailed §10.5 notice by the servicing liability cutoff, and BankCo requests purchase, the specified price is outstanding principal plus all accrued unpaid interest as of purchase. The beneficiary is BankCo, not automatically the borrower. The underlying authorization and correctness of those balances remain separate questions. The notice date is the third anniversary of the April 30, 2014 effective date, hence April 30, 2017, not a general borrower remedy deadline. Actual notice, affected assets, request, purchase, assignment and settlement all unknown.

§4.2(e) instead addresses certain preferred-share redemptions or repurchases following adverse judgments in actions filed within three years of separation. Regulatory instruction to raise capital within 90 days of the trigger, reasonable good-faith capital-raising efforts and a request within 12 months are separate predicates. The purchase amount is capped at the lesser of $400m and the regulator's required minimum; the instrument must meet the specified hypothetical bank-holding-company Tier 1 eligibility standard. This is not a general $400m loan guarantee, funded facility, regulatory finding or current capital balance. §4.2 also directs application of qualifying existing reserves before indemnification; §4.4 addresses insurance and tax offsets. Do not add reserve and indemnity to the underlying loss.

## Disclosure reconciliation

The pre-separation servicing branch of §2.3(a)(ii)(A) conditions liability on qualifying action or threat and notice, and distinguishes later-enacted law from later governmental reinterpretation. The latter does not itself remove otherwise covered restitution and similar liabilities; specified incremental systems/process costs are allocated separately. The transition servicing branch (B) has its own period, notice condition and treatment of monetary relief exceeding borrower-account correction. The printed text under §2.3 contains internal references to §4.3(a)(ii)(A)/(B); retain rather than silently repair. Article I defines Extended Servicing Cut-off Date, while the body uses Extended Servicing Liability Cut-off Date; do not assume the discrepancy changes the deadline.

The 2023 10-K description at pp.81 and F-74 says the indemnification excludes both subsequent law changes and changes in prior legal interpretations. That wording is broader than the original agreement's distinction. A later amendment, summary compression, or differing liability category may reconcile the descriptions. No misstatement finding without conformed agreement, branch-specific claim and disclosure context. The 2025 generic risk disclosure is not evidence that any particular indemnification obligation ended or was paid.

## Reproduction (six deterministic checks passed)

Calendar-day arithmetic and synthetic contract fixtures, not exposure or payment estimates:
```js
const days=(a,b)=>(Date.parse(b)-Date.parse(a))/86400000;
const checks=[days("2014-04-30","2017-04-30")===1096,
days("2014-04-28","2014-04-30")===2,
days("2014-04-30","2014-05-02")===2,
Math.min(400,250)===250,Math.min(400,500)===400,10000+300===10300];
if(!checks.every(Boolean))throw Error("fixture failure");
```

Actual purchase, accrued interest, reserves, capital demand, reimbursement and loss are unknown, not zero. No current facility spread or CUSIP assigned. BankCo assets are not presumptively SLM 2003-1 trust assets. HPK–GER nonmonetization, HM87 pp.312–313/JM76 Figs.2/4, GH83 capitalized-interest accounting (no new Î_N interpretation), rights-first Delta Bingo and Round 7 ATM/no-backdating preserved. Trace original entitlement and balance to servicing event, authorized notice, qualifying asset, request, actual owner/assignment, cash, security-specific representation, beneficiary and surviving borrower remedy. A corporate purchase right does not discharge borrower claims or establish securitization, reliance, loss causation, scienter or fraud.

Next gate: executed amendments and current servicing arrangement, timely notice/claim register, actual asset schedule and purchase settlement, corrected borrower accounts and downstream disclosures. SEC issuer disclosure review, applicable contract enforcement and ED/FSA FFEL oversight distinct. No external action. No application code changes or full suite run.
