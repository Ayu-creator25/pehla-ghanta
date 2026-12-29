# W4 RBI check — GPT-6

Date: 29 December 2026

Scope checked:
- RBI/2026-27/167, Third Amendment Directions, 24 June 2026.
- RBI/2025-26/170, Responsible Business Conduct Directions, updated 1 October 2026.
- `rules/fraud-rules.js`, `rules/reporting-steps.js`, `rules/index.html`, `rules/script.js`, tests and fixtures.
- `helper/drafts.js`, including English and Hindi strings and the Annex II(1) draft.

I used the two PDFs as the authority. I did not treat `RBI_FACTS.md`, comments, or test expectations as authority. No code was changed.

## WRONG — fix before relying on the result

### W1. New-regime compensation is shown for cases not yet shown to fall under paragraph 76N

**Files:** `rules/fraud-rules.js` lines 124–148; `helper/drafts.js` lines 56–57, 74–75, 131–132.

The engine permits compensation estimates for `coerced`, `stolen_credentials`, and `unsure` scenarios (line 136), then sets `compensation.applies` from those scenario names and the other checks (lines 137–141). It does not require a finding that the fraudulent EBT is covered by paragraph 76N/customer negligence. The caveat at lines 145–147 admits that the scheme is meant for cases where the bank finds customer negligence, but the result can still say the compensation applies and produce an application draft.

**RBI:** 76T(1): “fraudulent EBT(s) covered under paragraph 76N above”. Paragraph 76N concerns cases where the fraudulent EBT occurs due to “negligence by the customer”. Paragraph 76T(1)(a) also requires the loss to be “established to be bona fide”.

A coerced payment, stolen credentials, or an unsure classification does not by itself prove customer negligence. The bank's classification is needed. The estimate must be clearly conditional on the bank finding a 76N case and bona fide loss; the current `applies` result is too strong.

### W2. Old-regime rules are applied to bank types outside the Directions

**File:** `rules/fraud-rules.js`, old-regime branch lines 162–190.

The new-regime branch checks bank scope. The old-regime branch does not. `scope` starts as `{ inScope: true }` and is never changed in that branch. So old rules are returned as applicable even when `bankType` is small finance, payments, regional rural, local area, or cooperative.

**RBI:** 2025 Directions, Introduction: Directions consolidate instructions for Commercial Banks “excluding Small Finance Banks, Payments Banks, Regional Rural Banks and Local Area Banks”. Paragraph 3 applies to “Commercial Banks”; paragraph 4 definitions describe Commercial Banks and do not include co-operative banks.

For these other bank types the tool must not say these old rules apply. The out-of-scope result should cover the old regime too.

### W3. Old-regime liability is calculated from the transaction date when the bank-alert date is missing

**File:** `rules/fraud-rules.js` lines 164–177.

If `alertReceivedOn` is missing, the engine substitutes the transaction date (line 164), then calculates the 3-day and 7-day windows and liability from that date. The assumption is disclosed, but the resulting liability number can still be wrong.

**RBI:** 2025 Directions, paragraph 67(2): customer notifies within three working days “of receiving the communication from the bank”. Paragraph 70 uses the date of “receiving the communication”. Paragraph 71 excludes “the date of receiving the communication”.

The transaction date is not a permitted substitute. Without the actual alert-received date, the old third-party-breach reporting window and liability cannot be calculated.

### W4. The Annex II(1) draft does not reproduce the RBI application form and changes its declarations

**File:** `helper/drafts.js` lines 53–59 and Hindi equivalents 128–134.

The note says to copy details into the bank's form, which is sensible, but the generated “Compensation application” is not a faithful version of Annex II(1). It omits these required form fields/text:
- Address to the Branch Manager, bank and branch, and application date.
- National Cyber Crime Reporting Portal / 1930 complaint reference and “copy enclosed”.
- Bank account / credit card number (the draft only supplies last four digits).
- Bank advice date and the advised amount, in figures and words.
- Applicant's signature, name, Unique Customer Identification Code and address.

It also changes the declarations. Annex II(1), paragraph 2 says the individual has not previously availed compensation. The draft's first point is close. But Annex II(1), paragraph 4 says a claim established as “false” or “repeated claims” makes the applicant liable to refund the compensation. The draft replaces this with a different statement that the bank may debit an amount paid “more than is due”. Annex II(1), paragraph 5 separately authorises the bank to debit an additional amount received over the amount lost if a subsequent recovery is credited. The draft does not state that authorisation accurately.

**RBI:** Annex II(1), paragraphs 2–5, including “false” or “repeated claims”, “refund the compensation received”, and the specific authorisation for “subsequent recovery”. Paragraph 76T(4) says the bank provides the application form “as per the format provided at Annex II(1)”.

The draft may be an aid to prepare information, but must not be presented as the Annex II(1) application itself or as a complete substitute for the prescribed form.

### W5. Compensation draft implies the bank chooses the amount

**File:** `helper/drafts.js` line 56; Hindi line 131.

The sentence says the bank decides “if it applies and how much is paid”. The bank does examine whether the complaint is bona fide and whether the conditions apply, but the amount is set by the formula in 76T(1): 85% of net loss or ₹25,000, whichever is less.

**RBI:** 76T(1): “85 per cent of the net loss amount ... or ₹25,000, whichever is less”.

The bank does not have an open-ended choice of the amount under this paragraph. The sentence should distinguish the bank's eligibility assessment from the formula.

### W6. Old Table 1 account choices are not exact

**File:** `rules/index.html` account choices; `rules/fraud-rules.js` account kinds and caps; `rules/fraud-rules.js` rulesSummary line 216.

The page calls the ₹10,000 category “Current account of a micro or small business” and “Individual's current account, small balance”. Table 1 says “Current / Cash Credit / Overdraft accounts of MSMEs”, and for individuals it specifies annual average balance during the preceding 365 days / limit “up to ₹25 lakh”. The UI omits Cash Credit and Overdraft for these choices, omits medium enterprises from MSME, and does not state the ₹25 lakh test. It also labels PPI as a “Prepaid wallet” and omits gift cards.

**RBI:** 2025 Directions, paragraph 68(2), Table 1: “Pre-paid Payment Instruments (PPIs) and gift cards”; “Current / Cash Credit / Overdraft accounts of MSMEs”; and individual current / Cash Credit / Overdraft accounts with annual average balance / limit “up to ₹25 lakh”.

The ₹5,000 and ₹10,000 and ₹25,000 cap amounts are otherwise mapped correctly in the engine. But the UI categories can lead users to choose the wrong cap.

## CANNOT TELL — primary text does not settle this or required facts are missing

### C1. Whether transaction day is day zero for the new five-calendar-day period

**File:** `rules/fraud-rules.js` lines 105–106, 161; tests assume 5 January offset.

The engine uses transaction date + 5 days. This is a reasonable date calculation, but the Directions do not expressly say whether the occurrence date is counted as day one or excluded.

**RBI:** 76M: “within five calendar days from the date of its occurrence”. 76T(1)(b) uses the same “within five calendar days from its occurrence”.

The exact final date cannot be confirmed from the words alone. The code does disclose its assumption and tells users not to wait. Do not present the day-zero convention as an explicit RBI instruction.

### C2. Exact old working-day dates without the home-branch calendar

**File:** `rules/fraud-rules.js` lines 23–49, 166–177; test at `rules/tests/engine.test.mjs` on Saturday rules.

The code assumes Monday–Saturday, except Sundays and second/fourth Saturdays, with no local holidays. It labels dates as estimates. RBI does not prescribe that generic calendar in these paragraphs.

**RBI:** 2025 Directions, paragraph 71: working days are counted “as per the working schedule of the home branch of the customer”.

The legal counting rule is confirmed. The exact calculated date cannot be confirmed without the actual home-branch schedule and applicable holidays.

### C3. New one-year compensation cut-off at the exact anniversary

**File:** `rules/fraud-rules.js` line 131.

The engine accepts transaction dates before 1 January 2028 and excludes 1 January 2028. The amendment says compensation is payable for losses incurred “up to one year from the effective date”, but does not expressly state how the anniversary day is treated.

**RBI:** 76U: “occurring up to one year from the effective date of these Directions”. Amendment paragraph 3(2) says the Directions apply to transactions “on or after January 1, 2027”.

The broad one-year limit is confirmed; the exact last included date is not explicit.

### C4. Rounding of 85% when the result is not a whole rupee

**File:** `rules/fraud-rules.js` lines 78–80.

The engine uses `Math.round`. The RBI formula says 85% of net loss or ₹25,000, whichever is less, but does not state a rounding method in the cited text.

**RBI:** 76T(1): “85 per cent of the net loss amount ... or ₹25,000, whichever is less”.

The formula is confirmed. The specific rounding method cannot be confirmed from these Directions.

### C5. Old-regime customer-negligence classification for coerced or voluntary payments

**File:** `rules/fraud-rules.js` lines 179–186.

The code says a payment approved by the customer is “usually treated as customer negligence”. The old text does not address coerced approval or voluntary payments in the way the 2026 amendment later defines fraudulent EBTs. It is not possible to classify every such case from paragraphs 64–76 alone.

**RBI:** 2025 Directions, paragraph 68(1), gives negligence “such as where she / he has shared the payment credentials”. The new definition in amendment paragraph 4(15A) expressly adds approval under “coercion or duress”, but that is for the new regime.

For these old cases, the bank's classification and facts are needed. Do not infer negligence solely from approval.

### C6. Old-regime liability for stolen credentials without knowing how they were obtained

**File:** `rules/fraud-rules.js` lines 180–184.

The engine calculates the third-party-breach tiers for `stolen_credentials`, then adds a warning if credentials were shared. Whether the customer shared credentials or a third party obtained them by fraud is a material distinction.

**RBI:** 2025 Directions, paragraph 68(1): “negligence by a customer, such as where she / he has shared the payment credentials”. Paragraph 67(2) and 68(2) concern third-party breach where the deficiency lies elsewhere in the system.

Without the facts and bank's classification, the engine cannot choose the applicable category.

### C7. Whether all coercion cases fit the new definition

**File:** `rules/fraud-rules.js` lines 116–117 and page scenario label.

The amendment includes customer approval “under coercion or duress from the third-party”. A user saying they felt pressured or scared is not, by itself, enough to establish all elements of that definition. The bank must examine and classify the case.

**RBI:** definition 4(15A); paragraph 76K requires the bank to “examine and classify each complaint”.

The definition itself is confirmed; automatic classification from the broad user-facing scenario is not.

### C8. Cross-border resolution dates in an individual assessment

**File:** `rules/fraud-rules.js` lines 107–108; rules summary line 208.

The summary correctly says 45 calendar days domestic and 60 cross-border. The case engine always calculates 45 days and has no cross-border input. For a cross-border complaint, its displayed assessment date cannot be confirmed.

**RBI:** 76Q: “45 calendar days” for domestic and “60 calendar days” for cross-border fraudulent EBT complaints.

### C9. Whether 1930 reporting steps apply to pre-2027 transactions as an RBI requirement

**File:** `rules/reporting-steps.js` lines 5–40; old action at `rules/fraud-rules.js` line 189.

The new amendment expressly names the National Cyber Crime Reporting Portal and 1930. The old Directions, paragraphs 64–76, require customers to notify their bank and require bank reporting channels, but do not establish the same 1930 requirement in these paragraphs. The old action correctly marks its 1930 source as secondary. The shared reporting-steps list is based on the new amendment and is not date-specific.

**RBI:** 2026 amendment, 76G names the Portal / Helpline. 2025 Directions, paragraph 66 describes notification to the bank and 24x7 bank channels.

The 1930 advice is useful, but cannot be described as a requirement sourced from old paragraphs 64–76.

## CONFIRMED

### New regime and scope

- **CONFIRMED — effective date.** Amendment paragraph 3(2): applies to EBTs “on or after January 1, 2027”. The engine switches regimes on that date.
- **CONFIRMED — bank scope.** Amendment opening text expressly excludes Small Finance Banks, Payments Banks, Regional Rural Banks and Local Area Banks. The new-regime scope check is correct for these categories. Co-operative banks are not Commercial Banks under the 2025 Directions' paragraph 3/definition structure.
- **CONFIRMED — fraudulent EBT definition.** Amendment paragraph 4(15A): includes third-party use of credentials obtained “through fraudulent means” and customer approval “under coercion or duress”.
- **CONFIRMED — bank negligence examples.** Amendment paragraph 4(20B) includes missing mandated systems, missing mandatory alerts, no 24x7 channels, failure to act diligently on notification, and system malfunctions/security breaches/internal fraud.
- **CONFIRMED — customer negligence examples.** Amendment paragraph 4(20C) includes failure to take reasonable care with credentials, not notifying promptly, ignoring clear directed warnings, downloading malicious apps, and failing to update contact details.
- **CONFIRMED — bank fault zero liability.** 76L: zero liability and reversal “irrespective of whether the transaction is reported by the customer or not”.
- **CONFIRMED — third-party breach window.** 76M: report to bank within five calendar days from occurrence for zero liability and reversal; after five days, liability is under bank policy.
- **CONFIRMED — post-report loss.** 76O: loss from an unauthorised transaction occurring after customer reporting “shall be borne by the bank”.
- **CONFIRMED — complaint burden.** 76K: burden of proving customer liability “shall lie on the bank”.
- **CONFIRMED — complaint response limit.** 76Q: maximum 45 calendar days domestic and 60 calendar days cross-border.
- **CONFIRMED — credit-card shadow reversal.** 76R: within five calendar days from receipt of customer notification; the amount is the amount involved. The draft's English request is accurate if “this report” means notification received by the bank.
- **CONFIRMED — value dating and interest.** 76R requires reversal value-dated to original occurrence and no loss of interest / additional interest or charges, as applicable.
- **CONFIRMED — compensation gross-loss ceiling and formula.** 76T(1): gross loss up to ₹50,000; 85% of net loss or ₹25,000, whichever is less.
- **CONFIRMED — compensation recovery treatment.** 76T(1) defines net loss after recoveries before or after compensation; 76T(3) requires recalculation after later recovery.
- **CONFIRMED — lifetime limit.** 76T(1) and Annex II(1) paragraph 2: available once during the individual's lifetime / only once.
- **CONFIRMED — dual reporting for compensation.** 76T(1)(b): report to the Portal / 1930 and to the bank within five calendar days.
- **CONFIRMED — bank application form and payment deadline.** 76T(4) requires the bank to provide Annex II(1) after it finds the complaint bona fide; 76T(5) says compensate within five calendar days of receiving the application.
- **CONFIRMED — compensation for negligence cases only.** 76T(1) expressly limits it to fraudulent EBTs covered under 76N. This is the reason W1 is wrong.
- **CONFIRMED — no old small-value compensation.** Old paragraphs 64–76 contain no equivalent scheme; 76T is inserted by the 2026 amendment and applies to the new regime.

### Old regime

- **CONFIRMED — zero liability for bank fault.** 2025 paragraph 67(1): bank contributory fraud / negligence / deficiency, “irrespective” of customer reporting.
- **CONFIRMED — third-party breach within three working days.** Paragraph 67(2): customer notifies bank within three working days of receiving its communication.
- **CONFIRMED — four-to-seven-working-day cap.** Paragraph 68(2): lower of transaction value and Table 1 amount.
- **CONFIRMED — Table 1 amounts.** ₹5,000 for BSBD and all other savings accounts; ₹10,000 for PPIs/gift cards, MSME current/CC/OD, qualifying individual current/CC/OD up to ₹25 lakh, and credit cards up to ₹5 lakh; ₹25,000 for other current/CC/OD and credit cards above ₹5 lakh. UI category wording omissions are W6.
- **CONFIRMED — after seven working days.** Paragraph 69: bank's Board-approved policy.
- **CONFIRMED — count from home branch.** Paragraph 71: home-branch working schedule, excluding the communication-received date.
- **CONFIRMED — shadow reversal.** Paragraph 72: within 10 working days of notification, value-dated to unauthorised transaction date.
- **CONFIRMED — old resolution limit.** Paragraph 73: resolve within policy time, maximum 90 days; if unable to resolve / determine liability within 90 days, pay compensation prescribed in paragraphs 67–72.
- **CONFIRMED — burden of proof.** Paragraph 75: burden of proving customer liability lies on bank.

### Page and reporting-step sentences

- **CONFIRMED — page's new-regime summary 4(15A), 76L, 76M, 76N, 76O, 76Q, 76R, 76T and 76U** are broadly faithful summaries, subject to W1 and C1/C3/C8 above.
- **CONFIRMED — page's old-regime summary 67(1), 67(2), 68(2), Table 1, 69, 68(1), 72 and 73** is broadly faithful, subject to W2, W3, W6 and C2/C5/C6 above.
- **CONFIRMED — new reporting steps.** `reporting-steps.js` references 76G (24x7 bank channels and 1930 / portal), 76I (acknowledgement and complaint number), 76J (prompt steps to prevent further unauthorised EBTs), and 76T(4)–(5) (form and five-day payment after application).
- **CONFIRMED — reporting to 1930 for compensation.** 76T(1)(b) expressly requires reporting to the Portal / 1930 as well as to the bank.
- **CONFIRMED — old zero-liability and limited-liability labels.** The old checklist labels match the conditions in paragraphs 67–70 when the correct communication date and bank working calendar are known.
- **CONFIRMED — draft bank complaint asks.** Drafts asking for complaint registration, complaint number, blocking further unauthorised debits, and credit-card shadow reversal are consistent with 76I, 76J and 76R (and old paragraphs 66 and 72 where applicable). Asking the bank to explain its classification is a request, not a separate RBI deadline.
- **CONFIRMED — drafts' dual-reporting condition.** English and Hindi lines 57 and 132 reflect 76T(1)(b), subject to the unresolved day-count convention in C1.
- **CONFIRMED — family safety advice is not an RBI rule claim.** The statements about not sharing OTP/PIN/password and video-call arrests are general safety advice, not claims established by these two RBI PDFs. They were not verified by these PDFs.

## Test run

Command: `node --test rules/tests/*.test.mjs`

Result: 34 tests passed, 0 failed. This confirms the tests match the current code. It does not prove the code matches RBI. In particular, the tests encode the day-zero assumption and do not test the out-of-scope old-bank case, missing alert date, or exact Annex II(1) wording.

I did not run `node handoff/tools/check-all.mjs`; that tool is not included in this W4 pack. I did not open a browser or test a live site.

## Overall result

**WRONG items found.** Send this report to the main Claude chat today before further work depends on these rules. Do not change the code as part of this independent check.
