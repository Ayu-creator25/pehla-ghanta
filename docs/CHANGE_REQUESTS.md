# Change requests

Anyone who needs a change outside their own files writes it here (or in the hand-back note) and stops. The owner decides. Format: date, requester (model or person), what, why, which files, whether it touches the contract.

## Open

### CR-1 (proposed by the handoff author, 2026-12-25)
- **What:** add old para 75 ("the burden of proving customer liability lies on the bank") to `rulesSummary().oldRules`, and mention it in the old-rules verdict detail.
- **Why:** it is in the primary text and helps the visitor; the new rules already show 76K.
- **Contract impact:** none to `assess_case` fields. Text only. Fixtures for old-rules cases will change, so regenerate them and bump `ENGINE_VERSION`.

## Done

(none yet)
