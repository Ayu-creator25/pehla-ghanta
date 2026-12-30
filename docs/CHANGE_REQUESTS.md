# Change requests

Anyone who needs a change outside their own files writes it here (or in the hand-back note) and stops. The owner decides. Format: date, requester (model or person), what, why, which files, whether it touches the contract.

## Open

### CR-1 (proposed by the handoff author, 2026-12-25)
- **What:** add old para 75 ("the burden of proving customer liability lies on the bank") to `rulesSummary().oldRules`, and mention it in the old-rules verdict detail.
- **Why:** it is in the primary text and helps the visitor; the new rules already show 76K.
- **Contract impact:** none to `assess_case` fields. Text only. Fixtures for old-rules cases will change, so regenerate them and bump `ENGINE_VERSION`.

## Done

### CR-3 (2026-12-30, approved by the owner)
Old rules, scenario `unsure`: no longer gives a liability of 0 or a cap; the verdict says it depends on who was at fault and the bank decides. The 4 to 7 day date label now says "(third-party breach)". Engine 2026-12-30.1, fixtures regenerated. No field or action changed. New Hindi lines need review.

### CR-2 (2026-12-29, approved by the owner)
Fixes from QA_REPORT_GPT-6: old rules now out of scope for excluded bank types; no "usually negligence" claim; says when the alert date is assumed; negligence condition shown with the estimate; full Table 1 wording. Sentences changed, data shape unchanged. Engine 2026-12-29.1, fixtures regenerated.

(none yet)
