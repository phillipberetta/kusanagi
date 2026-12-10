# SAIG annual access confirmation — December 10 deadline extension and control separation

Reviewed 2026-12-10. New dated amendment, not a new borrower repayment deadline. Parent 07bc8edb2dfdd7cc5330fc54fed332e8b6930cbd. Supplements [December 9 SAIG access bridge](2026-12-09-saig-access-disbursement-report-bridge.md) and [EDconnect 8.6.2 deadline](2026-12-09-edconnect-862-security-deadline.md); their original December 31 dates remain valid as historical representations, superseded prospectively for active confirmation only.

## Source and correction lineage

- [GENERAL-26-60, October 2, updated December 10](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-10-02/active-confirmation-required-dec-31-2026-maintain-access-fsa-systems-deadline-extended-jan-31-2027), header, update note, Who Completes Active Confirmation, How To Complete Active Confirmation, Last Modified. The dated update extends annual institutional confirmation to January 31, 2027 because some users encountered validation difficulties; FSA reports working on open support tickets. The body still describes December 31 as deadline. Read the later explicit amendment as controlling the agency instruction; preserve original body date, not silently correct it. No exact publication hour, cutoff hour, incident population or ticket closure count recovered.
- [FSA What's New](https://fsapartners.ed.gov/knowledge-center/whats-new), GENERAL-26-60 entry, reproduces extended title but retains October 2 original publication date. [Original print rendering](https://fsapartners.ed.gov/fsa-print/publication/1007563) and [NASFAA October 8](https://www.nasfaa.org/news-item/39982/Complete_Active_Confirmation_Requirements_by_Dec_31_to_Retain_User_Access_to_FSA_Systems) independently recover old December 31 instruction. The current change is cross-checked against two FSA surfaces; no independent external report of the new date recovered yet. [FSA FAQ](https://fsapartners.ed.gov/help-center/fsa-partner-connect-frequently-asked-questions-faq/active-confirmation-faq), What happens if action is not taken on a user?, describes automatic deactivation after confirmation period. Actual deactivation date and implementation of amended date remain unverified.
- [GENERAL-26-80, December 9](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-12-09/mandatory-saig/fti-saig-software-upgrade-edconnect-862-security-patch-installation-jan-22-2027) separately requires January 22 security patch for EDconnect users. No amendment to that deadline inferred. [GENERAL-26-70](https://fsapartners.ed.gov/knowledge-center/library/electronic-announcements/2026-11-06/saig-users-upgrade-edconnect-861-and-tdclient-350-software-dec-7-2026-updated-dec-1-2026) retains December 7 preparation date.

| Control | Original deadline | Current instruction |
|---|---|---|
| Institutional active confirmation | 2026-12-31 | 2027-01-31 |
| EDconnect 8.6.2 per-workstation patch | 2027-01-22 | unchanged |
| Compatibility preparation | 2026-12-07 | unchanged |

31 calendar days extension; 52 days from update to new deadline; patch deadline now precedes authorization deadline by 9 days. Calendar intervals are not service outages or grace periods for other controls.

Deterministic fixture (four assertions executed):
```js
const d=(a,b)=>(Date.parse(b)-Date.parse(a))/86400000;
const checks=[d("2026-12-31","2027-01-31")===31,
d("2026-12-10","2027-01-31")===52,
d("2027-01-22","2027-01-31")===9,
d("2026-12-10","2026-12-31")===21];
if(!checks.every(Boolean))throw Error("calendar fixture");
```

## HM87/JM76 / HPK–GER / rights-first

Primary and secondary administrators validate mailbox/service permissions; E&O and alternate E&O administrators validate their own domain. Actual access confirmation, authorized role, client patch, authentication, batch receipt, COD/NSLDS processing and correction, recipient delivery and subsequent servicing remain separate. Acknowledgment of some validation difficulties is not an estimate of nationwide outage, borrower injury, fault or loss. Extension does not authorize retaining unneeded user access or establish that tickets were resolved. Preserve GH83/Î_N, legal claims, market claims and operational payments separately; no security/CUSIP, facility spread, borrower exposure or completed remedy recovered. Round 7 no backdating. 

Next gate: aggregate validation attempts and completion by role, open/closed support tickets and cause, automatic deactivation configuration effective date, actual access loss and restoration, batch rejects/replays, COD/NSLDS reconciliations and actual recipient payments. ED/FSA Partner Connect operations and OIG oversight; no external action. Source bytes/fingerprints and independent new-date external corroboration not recovered.

## Coverage

README, major answers/correction ledger, spot files, evidence directory and recent commits reviewed. Targeted Supreme Court, Havens, Missouri §1082, DOJ, FSA, OIG/GAO, SEC, borrower organization and six-state searches incomplete. Havens GovInfo November 18 ECF 36 denies preliminary relief and reserves dismissal motion; Justia docket retrieval November 18; no new disposition established. PPSL still lists December 10 Sweet hearing without outcome; SEC 2006-7 December 7 8-K gives auction intent only, December 9 result not recovered. DGS10 separately checked at [FRED](https://fred.stlouisfed.org/series/DGS10) (Dec 8 5.01%, Dec 9 15:16 CST update) and [H.15](https://www.federalreserve.gov/releases/h15/) (Dec 9 release; next daily release 4:15 ET). [NY Fed ACM](https://www.newyorkfed.org/research/data_indicators/term-premia-tabs) checked separately; authoritative numerical observation and publication vintage unrecovered. No spot revision, no forward fill or other monitoring changes.
