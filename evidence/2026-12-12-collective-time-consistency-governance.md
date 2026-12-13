# Collective time consistency — representative-agent governance boundary

Reviewed December 12, 2026. Historical methodological recovery, not a new market or litigation event. Parent observed f9ce52c1bc2125bdaa6b3599e9d730e4e90fe76e. Public academic sources and an original deterministic toy fixture only.

## Different time-consistency questions

- Jackson and Yariv, [Collective Dynamic Choice: The Necessity of Time Inconsistency](https://doi.org/10.1257/mic.20140161), AEJ Microeconomics 7(4), 150–178, November 2015, publisher abstract: for collective selection of a common consumption stream, heterogeneous time preferences prevent simultaneous Pareto efficiency, nondictatorship and time consistency in the authors' aggregation setting. Their nondictatorial voting result concerns intransitive collective decisions. [October 2011 author draft](https://web.stanford.edu/~jacksonm/collectiveTime.pdf), printed pp.2–3, illustrates changing relative weights under a utilitarian sum; parsed text inspected, page-image recovery failed. The draft and journal version are distinct. [Separate experimental article](https://doi.org/10.1257/aer.104.12.4184), AER 104(12), 4184–4204, December 2014, publisher abstract, reports present bias under heterogeneous utilitarian aggregation and experimental evidence. Do not treat laboratory shares as calibrated portfolio parameters.
- Bhattarai, Eggertsson and Gafarov, [NBER WP 21336](https://www.nber.org/papers/w21336), July 2015 issue, June 2015 version, publisher abstract: QE at the short-rate ZLB can alter future incentives and signal low future real rates; coordinated policy and independent-central-bank balance-sheet models are distinguished. [Final journal article](https://doi.org/10.1093/restud/rdac063), Review of Economic Studies 90(4), 1759–1799, online September 7, 2022, issue July 2023, publisher abstract and author publication record: maturity reduction induces expected future expansion in the modeled time-consistent equilibrium. This is a conditional equilibrium result, not an impossibility theorem for collective welfare aggregation. No empirical QE effect inferred for the student-loan portfolio. Full final proofs and replication data not inspected in this checkpoint.

## Original fixture (not fitted)

Two individuals with linear period utility, equal positive welfare weights and exponential discount factors 1/4 and 3/4. Let the unnormalized aggregate weight at horizon k be D(k)=(1/4)^k+(3/4)^k. Then D(0)=2, D(1)=1, D(2)=5/8. The aggregate one-period discount ratio is initially 1/2, then 5/8. Compare mutually exclusive common rewards 10 and 18:

| Evaluation at date 0 | Earlier reward | Later reward | Selected by sum |
|---|---:|---:|---|
| Dates 0 vs 1 | 20 | 18 | Earlier |
| Dates 1 vs 2 | 10 | 11.25 | Later |

With unchanged equal weights and preferences re-evaluated at date 1, the latter choice reverses (20 versus 18 in date-1 units). No new information or feasible-set change is needed. Fixed aggregate exponential discounting cannot reproduce both rankings under the same linear utility specification. Commitment and reoptimization are separate choices of institution. No assumption that actual public agencies or borrowers maximize this toy objective.

More generally, for positive weights and positive exponential discount factors, D(k+2)D(k)-D(k+1)^2 equals the sum over distinct unordered pairs of w_i w_j (d_i d_j)^k (d_i-d_j)^2. It is strictly positive if at least two factors differ. Hence the successive ratios increase. This is a mathematical property of a positive mixture, not a legal standard or a measured welfare loss.

Reproduction using exact integer-scaled quantities (all checks passed):
```js
const checks=[
  2*10>18*(1/4+3/4),
  10*(1/4+3/4)<18*((1/4)**2+(3/4)**2),
  18/2<10,18*5/8>10,5/8>1/2
];
if(!checks.every(Boolean))throw Error("fixture");
```
All operands are exactly representable binary fractions here; no external inputs.

## Design consequence for public credit

Do not infer that a single collection objective represents all affected parties or that changing weights midstream is a continuity-preserving transition. Even individually consistent decision-makers can generate aggregate reversal. Conversely, an authorized change of law, a resource shock, a new observation and a change of preference weights are different events. A reversal is not itself proof of motive, opportunism or unlawfulness.

Proposed audit gate (not an adopted Charter or legal holding): first identify the governing rights and operative date, then feasible lawful alternatives, dated information and authorized decision-maker; record the actual transition and delivery. Preserve the prior decision rule and affected cohort's remaining contingent branches. A new binding cap can change feasibility prospectively without establishing that an earlier financing undertaking has been performed. For the professional Direct Unsubsidized $200,000 aggregate cap, retain program/CIP, vintage, interim exception, institutional cap, actual origination and disbursement, then any private refinancing and recourse, as separate variables. No imputed borrower loss or market spread. In the PSLF/IDR lanes, eligibility, qualifying credit, application, adjudication, discharge and refund are not one endpoint.

HM87 pp.312–313/JM76 Figs.2/4: distinguish agent information, compensation schedule, monitoring and bonding expenditures, and residual loss against a specified performance benchmark. Compensation tied to an aggregate proxy does not establish delivery of the underlying undertaking. HPK–GER: lawful contingent claim, market claim and operational payment remain distinct. GH83/Î_N: do not infer capitalized interest from a change of objective. Delta Bingo and Round 7: retain contemporaneous information and authorization, no retrospective strike change. No legal entitlement, scienter, causal inference, facility-wide exposure or Treasury yield effect computed from this example.

## Coverage

README, major-answers/corrections, spot.json/spot.html, sampled evidence index and recent commits inspected. Repository code search for Yariv and 21336 returned no matches; not exhaustive evidence inventory. Targeted public searches for Havens, Missouri, Supreme Court orders, ED/FSA, SEC, GAO/OIG and six-state institutional records found no additional independently established urgent event. [Havens public docket reproduction](https://dockets.justia.com/docket/district-of-columbia/dcdce/1%3A2026cv00816/290158) explicitly last retrieved November 18; GovInfo ECF36 remains November 18. Current direct docket completeness not established. [SLM 2006-7 8-K](https://www.sec.gov/Archives/edgar/data/1370218/000114036126047249/ef20087246_8k.htm) still provides intention, not actual December 11 A-6C award or settlement. Full DOJ/SG, appellate, borrower-organization and state enforcement coverage not completed. [FRED DGS10](https://fred.stlouisfed.org/series/DGS10) December 10 observation 4.93%, December 11 update 15:16 CST, next release December 14; unchanged. [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) separately opened; numerical primary vintage not recovered; null retained. No spot change, no source-byte hashes, no application code changes or external action.
