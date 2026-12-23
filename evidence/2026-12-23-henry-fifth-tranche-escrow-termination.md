# Henry fifth-tranche escrow and termination gates — 2026-12-23

Historical/publication recovery of the already reported December 22 filing, not a second $113m commitment. NDIL 1:22-cv-00125. Review 2026-12-23; exact first public availability unknown. No personal records or source bytes retained.

## Sources
- [ECF 1362](https://storage.courtlistener.com/recap/gov.uscourts.ilnd.411049/gov.uscourts.ilnd.411049.1362.0.pdf), filed 2026-12-22, PDF pp.1–5: preliminary approval motion, not order; requested Angeion administration, Huntington National Bank escrow, QSF treatment, and notice timetable.
- [ECF 1362-4](https://storage.courtlistener.com/recap/gov.uscourts.ilnd.411049/gov.uscourts.ilnd.411049.1362.4.pdf), filed 2026-12-22: agreement ¶1(j),(n),(p)–(r) (PDF pp.6–8), ¶10–13 (pp.20–22), ¶21–25 (pp.32–35), ¶39 (p.41). Definition of Execution Date is 2026-12-02. Preserve separately from actual signing/completion: [ECF 1362-1](https://storage.courtlistener.com/recap/gov.uscourts.ilnd.411049/gov.uscourts.ilnd.411049.1362.1.pdf), PDF pp.6–8, states execution completed December 7; signature timestamps not independently transcribed. Earlier report of December 7 execution thus qualified, not replaced with a backdated actual event.
- [ECF 1323](https://storage.courtlistener.com/recap/gov.uscourts.ilnd.411049/gov.uscourts.ilnd.411049.1323.0.pdf), filed August 26, 2026: November 4 trial and pretrial deadlines vacated, status report due February 26, 2027 or seven days after appellate decision, whichever earlier, subject to later orders. Current complete docket not verified.
- [Independent reporting, December 23](https://thecollegeinvestor.com/96464/568-cartel-settlement-cornell-georgetown-notre-dame/) corroborates amounts, milestones and December 7 signing; [Reuters December 22](https://www.reuters.com/legal/government/cornell-georgetown-notre-dame-settle-financial-aid-antitrust-claims-113-million-2026-12-22/) corroborates aggregate and pending approval.

## Original terms and arithmetic (USD)
| Institution | Preliminary approval + 30 days | Final approval + 30 days | Total |
|---|---:|---:|---:|
| Cornell | 10000000 | 29000000 | 39000000 |
| Georgetown | 10000000 | 25000000 | 35000000 |
| Notre Dame | 10000000 | 29000000 | 39000000 |
| Derived sum | 30000000 | 83000000 | 113000000 |

Calendar convention ¶1(j) excludes trigger day and rolls last day over weekend/federal holiday. No approval date recovered; no absolute payment date inferred. ¶1(r) defines contractual Final Judgment separately from entry of Final Approval: appeal window/review must conclude. ¶21 joint all-or-none settlement; ¶22 conditional termination; ¶23 refund within ten contractual days of written termination notice, net of specified nonrefundable notice/admin costs (cap $350000) and with interest net of tax. ¶23 uses full contractual amount shares (39/113, 35/113, 39/113), not actual initial contribution shares (1/3 each). ¶14 fee-refund obligations also survive. ¶13 distribution requires court-approved plan, deductions and actual administration; no actual receipts established.

## Conditional negative control (inferred, not actual)
If all three initial deposits were made, no second deposits occurred, termination occurred, and refundable cash were exactly $30000000 (ignore interest, costs, taxes and other adjustments solely for illustration), ¶23 allocates $30000000 × [39,35,39]/113. Displayed to 3 significant figures: $10.4m, $9.29m, $10.4m. Relative to each initial $10m deposit the exact numerator of the difference over 113 is [+40000000,-80000000,+40000000] dollars, approximately +$354k, -$708k, +$354k. Sum differences zero. This is the expressly negotiated refund allocation, not an allegation of breach or inequity. No actual deposit, termination, or refund inferred; no assumption of independent settlement survival.

Reproduce with integer arithmetic: a=[39000000,35000000,39000000], b=[29000000,25000000,29000000], F=30000000, T=sum(a). Assert T=113000000, sum(b)=83000000, each a[i]=10000000+b[i], F+sum(b)=T, 319250000+T=432250000, sum(F*a[i])=F*T, and the two distinct difference numerators F*a[i]-10000000*T equal 40000000*1000000 and -80000000*1000000 respectively (divide by T, equivalently by 113 after reducing millions). Eight arithmetic assertions passed. No code or CI suite changed.

## HPK–GER / remedy perimeter
Entitlement (proposed Rule 23 class) → executed agreement / filed motion → authorized NDIL approval → conditional institutional escrow contributions → Huntington account (requested appointment) → court-approved net allocation and Angeion performance → eligible recipients. Keep termination and appeals branches. No security/CUSIP or student-loan asset ownership linkage recovered; no federal or private loan extinguishment inferred. Gross prior approved commitments $319.25m and proposed new $113m give $432.25m contingent aggregate, not distributions or realized loss. ¶20 expressly disclaims admission; no finding of antitrust liability or securities-law elements. Next: actual preliminary approval, account deposits, distribution order, appeal status, and §23 refund performance if applicable. NDIL retains settlement oversight under ¶25; Illinois law under ¶24. No new spot input or task setting change.
