# Rules Desk contract (v1, engine 2026-12-24.1)

This is the interface between the **Rules Desk** (`rules/`) and anything that asks it: the Helper site, other agent sites, tests and other AI models. **Frozen.** Change it only through `docs/CHANGE_REQUESTS.md` (see HANDOFF.md, section 9). The fixtures in `fixtures/` are generated from the real engine and checked by `tests/fixtures.test.mjs`.

## Where it lives

- Public page: `index.html`. Network: `pehla_ghanta_rules.network.json`. Manifest: `agent-manifest.json`.
- Local address while developing: `http://127.0.0.1:8090/` (host name `127.0.0.1` on purpose, see HANDOFF.md section 5).
- Network URL a partner uses: `http://127.0.0.1:8090/pehla_ghanta_rules` locally; the public https URL once hosted.
- Three read actions, shared with every origin (`callerOrigins: ["*"]`) through `bridge/bridge-actions.js`. All have `effect: "read"`. They store nothing and hold no visitor data.

| Action | Input | Returns |
|---|---|---|
| `get_rules_summary` | none | `{today, engineVersion, sources, newRegimeStart, newRules[], oldRules[], scopeNote, disclaimer}` |
| `assess_case` | the case, below | the assessment, or a refusal |
| `get_reporting_steps` | none | `{steps[], note, helpline}`; each step has `basis` of `rbi_text` or `secondary` |

On the model's side the tools are named `website_get_rules_summary`, `website_assess_case`, `website_get_reporting_steps`.

## `assess_case` input

Today's date is never an input. The site's own clock is used (`App.today()`), so a caller or a model cannot set it. For tests and demos, `?today=YYYY-MM-DD` in the page address pins it and the page shows a banner. The pure function `assessCase(input)` in `fraud-rules.js` does take `today`, which is how the fixtures pin it.

Required: `txnDate` (YYYY-MM-DD, the day the money left the account), `amountInr` (rupees), `bankType`, `scenario`.

```js
{
  type: "object",
  additionalProperties: false,
  required: ["txnDate", "amountInr", "bankType", "scenario"],
  properties: {
    txnDate: { type: "string", format: "date", description: "The date the money left the account, YYYY-MM-DD. Ask the visitor; never guess it." },
    amountInr: { type: "number", minimum: 1, description: "The amount lost in rupees. Ask the visitor." },
    bankType: { type: "string", enum: ["commercial", "small_finance", "payments", "regional_rural", "local_area", "cooperative", "unsure"], description: "The kind of bank. 'commercial' means a public or private sector bank, including SBI." },
    scenario: { type: "string", enum: ["coerced", "stolen_credentials", "bank_fault", "voluntary", "unsure"], description: "coerced: pressured or scared into sending it, such as a fake police call. stolen_credentials: someone used the visitor's card, UPI or login without approval. bank_fault: the bank's own mistake. voluntary: the visitor paid willingly for something fake. unsure: they do not know." },
    accountKind: { type: "string", enum: ["savings", "ppi", "current_msme", "current_individual_small", "current_other", "credit_card_upto_5l", "credit_card_above_5l"], description: "The account or card type. Optional." },
    reportedToBankOn: { type: "string", format: "date", description: "The date the visitor reported to the bank, if they did. Optional." },
    reportedTo1930On: { type: "string", format: "date", description: "The date the visitor reported to 1930 or cybercrime.gov.in, if they did. Optional." },
    alertReceivedOn: { type: "string", format: "date", description: "Only for transactions before 2027-01-01: the date the visitor received the bank's message about it. Optional." },
    recoveredInr: { type: "number", minimum: 0, description: "Money already recovered, in rupees. Optional." },
    isIndividual: { type: "boolean", description: "True for an individual or sole proprietor. Defaults to true." },
    priorCompensation: { type: "boolean", description: "True if the visitor already received the small-value compensation from any bank." },
  },
}
```

Runtime limitation: the agent runtime accepts only a small subset of JSON Schema. `pattern` is **not** accepted and made the whole assistant fail to load once. Use `format: "date"`. The engine validates everything again and is the real validator.

Meanings:

- `scenario`: `coerced` = pressured or scared into sending it (fake police, "digital arrest"). `stolen_credentials` = someone used the card, UPI or login without approval. `bank_fault` = the bank's own mistake. `voluntary` = paid willingly for something fake. `unsure`.
- `bankType`: `commercial` means a public or private sector bank (the June 2026 directions cover commercial banks other than small finance, payments, regional rural and local area banks). Anything else comes back with `scope.inScope: false`.
- `accountKind` matters only for the old rules' liability cap (Table 1) and the credit card shadow reversal date.

## `assess_case` output

On success `ok` is `true` and the object has: `engineVersion`, `regime {id, source}` (`new_2027` for a transaction on or after 2027-01-01, `old_pre2027` before), `today`, `transaction`, `scope {inScope, note}`, `verdict {headline, classification, detail, windowOpen, ...}`, `deadlines[]` (`id, label, date, weekday, daysLeft, status open|today|passed, basis, ref`), `compensation` (new rules only, else `null`), `actions[]` (ordered, with `urgency` now|soon|today|later and `ref`), `assumptions[]`, `warnings[]`, `disclaimer`.

`compensation` is `{applies, conditionalOnReporting, estimateInr, formula, netLossInr, conditions[{met, text}], caveats[], ref}`. `applies` can be true before the visitor has reported, as long as the window is still open. Then `conditionalOnReporting` is true and the UI must say the estimate holds only if they report to the bank and to 1930 in time.

On refusal the object is exactly `{ok: false, reason, field}`. Nothing else changes. Show `reason` to the visitor and focus `field`.

Never compute a date or an amount outside the engine. Dates are `YYYY-MM-DD`; `weekday` is English.

### Example

Input (today pinned to 2027-01-04):

```json
{
  "txnDate": "2027-01-03",
  "amountInr": 20000,
  "bankType": "commercial",
  "scenario": "coerced"
}
```

Output:

```json
{
  "ok": true,
  "engineVersion": "2026-12-24.1",
  "regime": {
    "id": "new_2027",
    "source": {
      "id": "RBI/2026-27/167",
      "title": "Responsible Business Conduct Third Amendment Directions, 2026",
      "date": "2026-06-24",
      "applies": "electronic banking transactions on or after 2027-01-01"
    }
  },
  "today": "Monday, 2027-01-04",
  "transaction": "Sunday, 2027-01-03",
  "scope": {
    "inScope": true,
    "note": ""
  },
  "verdict": {
    "headline": "Counts as a fraudulent transaction under the new rules, even though you approved it.",
    "classification": "fraudulent_ebt_coercion",
    "detail": "The new definition covers a payment the customer made after approval was obtained under coercion or duress from a third party (para 4(15A)). The bank must examine and classify the complaint, and the burden of proving your liability is on the bank (76K). Whether it is treated as your negligence or not is the bank's call, so keep every detail and message.",
    "windowOpen": true,
    "reportedToBankOnTime": null,
    "reportedTo1930OnTime": null
  },
  "deadlines": [
    {
      "id": "report_bank_1930",
      "label": "Report to your bank AND to 1930 / cybercrime.gov.in",
      "date": "2027-01-08",
      "weekday": "Friday",
      "daysLeft": 4,
      "status": "open",
      "basis": "5 calendar days from the date of the transaction. Count the transaction day as day 0 and do not wait for the last day.",
      "ref": "76M, 76T(1)(b)"
    },
    {
      "id": "bank_resolution",
      "label": "Bank must answer, if you report today, by",
      "date": "2027-02-18",
      "weekday": "Thursday",
      "daysLeft": 45,
      "status": "open",
      "basis": "At most 45 calendar days from the day the bank receives your complaint (domestic transaction).",
      "ref": "76Q"
    }
  ],
  "compensation": {
    "applies": true,
    "conditionalOnReporting": true,
    "estimateInr": 17000,
    "formula": "85% of the net loss or Rs 25,000, whichever is less, once in a lifetime (RBI table treats a loss of Rs 29,412 or more as Rs 25,000).",
    "netLossInr": 20000,
    "conditions": [
      {
        "met": true,
        "text": "You are an individual (a sole proprietor also counts)."
      },
      {
        "met": true,
        "text": "The gross loss is Rs 50,000 or less."
      },
      {
        "met": true,
        "text": "You have not taken this compensation before (once in a lifetime)."
      },
      {
        "met": true,
        "text": "The loss happened within one year of 1 Jan 2027 (para 76U)."
      },
      {
        "met": true,
        "text": "You report to the bank AND to 1930 or cybercrime.gov.in within 5 calendar days of the transaction."
      },
      {
        "met": true,
        "text": "Your bank is a commercial bank covered by these directions."
      }
    ],
    "caveats": [
      "It is meant for cases where the bank finds the customer was negligent (para 76T refers to 76N). If the bank finds a third-party breach or its own fault, you get zero liability and reversal instead, which is better.",
      "The bank must find your loss bona fide, and you apply on the bank's form (Annex II(1)). The bank pays within 5 calendar days of that application.",
      "If money is recovered later, the compensation is recalculated on the net loss."
    ],
    "ref": "76T, 76U, Annex II(1)"
  },
  "actions": [
    {
      "order": 1,
      "title": "Call 1930 or file at cybercrime.gov.in",
      "detail": "Report the fraud with the transaction ID, date, amount and the scammer's account or UPI ID. This is the step that lets banks try to hold the money, and it is required for the compensation above.",
      "urgency": "now",
      "ref": "76G, 76J, 76T(1)(b)"
    },
    {
      "order": 2,
      "title": "Report to your bank through its 24x7 channel",
      "detail": "Say the transaction was fraudulent, ask it to block further debits and to give you the complaint number, date and time. Loss after you report is the bank's, not yours.",
      "urgency": "now",
      "ref": "76G, 76I, 76J, 76O"
    },
    {
      "order": 3,
      "title": "Keep the evidence",
      "detail": "Screenshots of the messages, call logs, the UPI app history, the bank SMS alerts, and your complaint numbers.",
      "urgency": "today",
      "ref": "76I, 76K"
    },
    {
      "order": 4,
      "title": "Ask the bank for the small-value compensation form",
      "detail": "If the bank is satisfied the complaint is genuine it must give you the application form (Annex II(1)). It needs your 1930 or portal complaint number.",
      "urgency": "soon",
      "ref": "76T(4), Annex II(1)"
    },
    {
      "order": 5,
      "title": "Report the scammer's number, if it was a call, SMS or WhatsApp",
      "detail": "Sanchar Saathi 'Chakshu' (sancharsaathi.gov.in) takes reports of suspected fraud communication. Check the official site for the current steps.",
      "urgency": "later",
      "ref": "secondary source, check official site"
    }
  ],
  "assumptions": [
    "Day counting: the transaction day is day 0 and the 5 calendar days run from the date of the transaction (76M, 76T). The text does not say more, so do not wait for the last day."
  ],
  "warnings": [],
  "disclaimer": "This is a rules-based estimate from public RBI text, not legal advice and not a government service. Your bank decides how your case is classified. If you lost money, call 1930 now."
}
```

More cases, including refusals, old rules and out-of-scope banks, are in `fixtures/`.

## Calling it from another site

The caller's runtime asks the visitor first on a consent card (the runtime shows the first 140 characters of the request). Then the Rules Desk's own network runs in the visitor's browser, on the visitor's LLM key, and reads the three actions through the bridge in a hidden frame on the desk's address. The desk cannot see the chat that led to the call. A caller must never put names, phone numbers, bank account numbers or OTPs in a request.

Direct page-level calls from a partner page without an LLM (the bridge client in `runtime/action-transport.js`) are **not verified yet** (workstream W1 decides).
