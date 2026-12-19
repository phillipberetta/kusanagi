# Student-aid transfer proposals: savings-clause and certification vintages

Review 2026-12-19; parent 579ebf8748a1fdbb1246b37d62d660897fab2916. Historical source recovery, not new enactment, transfer or collection event. Extends [Treasury certification](2026-12-07-treasury-certification-tror.md) and [staffing and oversight](2026-12-16-fsa-staffing-onboarding-oversight-vintages.md). Separate from Treasury .033 and Student Debt Watch.

## Original legislative records and chronology

- [H.R. 9609 introduced text](https://www.govinfo.gov/content/pkg/BILLS-119hr9609ih/xhtml/BILLS-119hr9609ih.html), July 9 2026, §§2(b), 3, 5(d), 8(b)–(f), 9. [GPO metadata](https://www.govinfo.gov/app/details/BILLS-119hr9609ih). The House introduced text is not the committee-amended text.
- [HR9609ANS_01](https://docs.house.gov/meetings/ED/ED00/20260715/119464/BILLS-119-HR9609-W000798-Amdt-1.pdf), printed July 13 2026 11:06 am (timezone unspecified); pp.4–5, 7, 9–12, relevant page images inspected. [House committee July 15 markup](https://edworkforce.house.gov/calendar/eventsingle.aspx?EventID=413504), vote orders 6–14: eight proposed amendments failed, substitute adopted by voice, motion to report as amended 19–16. Committee action, not chamber passage. [Committee press release](https://edworkforce.house.gov/news/documentsingle.aspx?DocumentID=413568) corroborates markup.
- [S. 5744 introduced text](https://www.govinfo.gov/content/pkg/BILLS-119s5744is/xhtml/BILLS-119s5744is.html), November 18 2026, §§2(b), 3, 5(d), 6, 8, 9; [GPO metadata](https://www.govinfo.gov/app/details/BILLS-119s5744is) and [History of Bills](https://www.govinfo.gov/content/pkg/HOB-2026/html/HOB-2026.htm), S5759 [18NO], show referral to Senate HELP. [December 13 independent report](https://thecollegeinvestor.com/93019/senate-bill-move-student-loans-to-treasury/) corroborates the introduction, committee status, House vote and two-year difference. No enactment or subsequent floor action established. Direct Congress.gov and GPO bill-status XML inaccessible. First availability of legislative text versions and original source-byte hashes unknown.

## Textual comparison

| Gate | House introduced and adopted substitute | Senate introduced |
|---|---|---|
| §2(b)(1) latest effective date | No express outer limit | Two years after enactment |
| §5(d) OMB compliance certification trigger | Original reference: section 3(b) | Original reference: section 2(b) |
| §8(b) pending ED proceedings/applications | Pending at enactment | Pending at applicable transfer effective date |
| §8(c)(1) suit savings clause | Suits commenced before enactment (subject to §8(e)) | Suits relating to transferred function commenced before applicable effective date (subject to §8(e)) |
| §9(a) end class-exemption authority | Effective date of first transfer | Same |

House §3 has no subsection (b); §2(b) contains the effective-date provisions. The likely correction to the House cross-reference is §2(b), confirmed as the text of the Senate proposal, not a retroactive amendment to the House document. The House substitute retains the original cross-reference (p.7 lines 13–21) and enactment cutoffs (p.9 lines 10–15; p.10 lines 3–9). The Senate text changes both. No inference about drafting intent beyond the text. Both versions retain nonabatement, official substitution/addition and applicable administrative/judicial procedures in §8(d)–(f). Thus the later Senate savings cutoffs expressly cover a function-specific transition interval; omission from the House §8(b)/(c) wording alone does not prove that interim applications or litigation would be extinguished.

For Senate §2, let E = enactment, T1 = defaulted debt servicing/collection, T2 = nondefaulted debt servicing, T3 = remaining program functions. E <= T1 <= T2 <= T3 <= E plus two calendar years. Equal dates permitted by the text; do not require three distinct dates. None of E, T1, T2, T3 or actual transfer dates recovered. OMB §5(a),(d) would certify no net FTE increase at impacted agencies against enactment baseline on each applicable date; no inferred agency-specific staffing level or performance from certification. §6 leaves administrative responsibility with Treasury Secretary notwithstanding redelegation.

## Collection perimeter and actual-performance gate

[Treasury exemption chart](https://fiscal.treasury.gov/system/files/files/debt-management/cross-servicing-transfer-exemption-chart.pdf), p.1, displayed September 2024 footer (image inspected), ED and all-agency rows: ED-held or assigned delinquent/defaulted student loans and HEAL are listed as class exemptions. Separate statutory exceptions in 31 USC 3711(g)(2)(A) remain; TOP referral is distinct (chart footnote). [31 USC 3711](https://uscode.house.gov/us/usc/119-120/t31/s3711/) (g)(1),(2), and [Treasury TFM ch.5200](https://tfx.treasury.gov/tfm/volume1/part3/chapter-5200-exemption-class-debt-transfer-treasury-cross-servicing-program/) §§5215,5225 corroborate statutory versus discretionary class exceptions. [BFS cross-servicing guidance](https://fiscal.treasury.gov/debt-management/cross-servicing) assigns debt amount and tool authorizations to referring agency. The chart's opened rendition differs from an indexed rendition in unrelated agency rows; retain footer as printed, actual update/first availability unverified, no inference about changes to ED exemption from those other rows.

S.5744 §9(b)(2) defines the covered debt by ED assignment/holding, including Title IV B/D/E and HEAL; §9 does not terminate §3711(g)(2)(A) exceptions, automatically refer every loan, determine collection eligibility, or change every commercial FFEL trust's assets. Do not treat loss of discretionary exemption as borrower default, TOP initiation, cash receipt or lawful capitalization. [March 19 ED partnership announcement](https://www.ed.gov/about/news/press-release/us-department-of-education-and-us-department-of-the-treasury-announce-historic-federal-student-assistance-partnership) separately identifies operational collections and support. Original IAA PDF direct retrieval failed on this run; indexed §II.B describes tool authorization by ED. No inference of new IAA terms from proposed legislation. Treasury .033 privacy notice is not transfer enactment, assignment or collection authority.

## Deterministic checks (illustrative only)

Use ordered month offsets for hypothetical dates; not calendar date calculation or actual enactment.

```js
const valid=(e,a,b,c,end)=>e<=a&&a<=b&&b<=c&&c<=end;
const checks=[valid(0,0,0,0,24),valid(0,1,12,24,24),
!valid(0,1,12,25,24),!valid(0,2,1,24,24),
!(1<=0)&&1<=12,!(1<0)&&1<12,
!(12<12)&&12<=12,19+16===35];
if(!checks.every(Boolean))throw Error("fixture failed");
```

All eight assertions passed; last is recorded committee vote total. The fifth through seventh test hypothetical applications pending and suits commenced after enactment, before transfer, and equality at transfer; pending status and relation to function are assumed for illustration. They are not findings on actual case survival.

HPK–GER / HM87 pp.312–313 / JM76 Figs.2/4 / rights-first Delta Bingo / GH83 Î_N / Round 7: entitlement, certified input, actor, notice, collection transition, cash and correction remain separate; preserve θ uncertainty, γ allocation and operative constraints. Need final legislative version and enactment, function-specific notices, signed transfer inventories, OMB certifications and actual FTE/staff onboarding, contract and COR delegations, accepted referral/debt certification logs, reconciliation, reversals, payments and beneficiary delivery. No asset assignment, guarantor reimbursement, CUSIP or exposure inferred. Congressional HELP and House Education and Workforce oversight, ED/Treasury and their inspectors general are distinct from judicial review. No filing or external action.

## Current check coverage

README, protocol/corrections, evidence inventory, relevant records, spot.json and spot.html, recent commits inspected at parent. [Supreme Court order index](https://www.supremecourt.gov/orders/ordersofthecourt/26) through Dec 16; [FSA index](https://fsapartners.ed.gov/knowledge-center/whats-new) through Dec 16; [OIG index](https://oig.ed.gov/reports/list) through Dec 16. Targeted queries for circuits, Missouri, Havens/AliKhan, DOJ/SG, GAO, SEC/issuer, Protect Borrowers/PPSL/NCLC/Debt Collective, KS/MO/NE/AR/IA/SC institutional sources returned no additional verified urgent operative change. Direct Missouri/appellate and comprehensive state/issuer coverage incomplete. D.D.C. 26-1780 [index](https://docketnexus.com/case/american-association-of-nurse-practitioners-v-mcmahon-73379341/) still through Dec 17 ECF 68; December 18 reply and Maryland hearing outcome not recovered. Union case Dec 18 reporting already identified; original filing unavailable. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) 4.99%, Dec 17 observation, Dec 18 displayed 15:16 CST update, next release Dec 21; no change. [NY Fed ACM](https://www.newyorkfed.org/research/data-indicators/term-premia-tabs) separately checked; [workbook](https://www.newyorkfed.org/medialibrary/media/research/data_indicators/ACMTermPremium.xls) inaccessible; primary value, dates and vintage remain null. No spot update or independent task changes.
