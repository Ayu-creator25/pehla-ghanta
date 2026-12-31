# Pehla Ghanta (पहला घंटा, "first hour")

Help for the first hours after online banking fraud in India, such as a fake police "digital arrest" call or a UPI scam. It is two static open agentic websites that work together. English and Hindi.

**If you lost money: call 1930 and tell your bank now.** This project is not a government service and not legal advice. It does not file complaints or contact banks, and it cannot promise a refund, a freeze or compensation.

| Site | What it does |
|---|---|
| [Helper](https://pehla-ghanta-helper.ayug2025.workers.dev/) | Big buttons, a few questions, a consent card, the result, and ready-made messages |
| [Rules Desk](https://pehla-ghanta-rules.ayug2025.workers.dev/) | Public RBI rules worked out by plain code. Other agent sites can call it |

## Try it in one minute (no AI key)

1. Open the [Helper with a demo date](https://pehla-ghanta-helper.ayug2025.workers.dev/?today=2027-01-04).
2. Tap **I already lost money**.
3. Enter 3 January 2027, 20000, public or private bank, "scared or pressured into paying".
4. Read the consent card and agree. The answer comes from the other site: report by 8 January 2027, and a compensation **estimate** with its conditions. The bank decides.

## How it works

- **Rules code decides.** `rules/fraud-rules.js` picks the rules by the transaction date: the RBI directions of 2025 before 1 January 2027, and RBI/2026-27/167 from that day. An AI never works out the verdict shown on the buttons flow.
- **Ask first.** The Helper holds no RBI rules. It asks the Rules Desk only after you agree, without your name, phone or account number.
- **AI is optional.** With your own AI key, each site has an assistant. The Helper's assistant can ask the Rules Desk's assistant, again after you agree. AI text can drop or mix up details, so check dates on the buttons flow.

## Use the Rules Desk from your own agent site

- Network URL: `https://pehla-ghanta-rules.ayug2025.workers.dev/pehla_ghanta_rules`
- Add the site to `allowed_peers` in your manifest and the network URL to your agent's tools.
- Read-only actions: `get_rules_summary`, `assess_case`, `get_reporting_steps`.
- Inputs and outputs: [rules/docs/CONTRACT.md](rules/docs/CONTRACT.md), with examples in `rules/fixtures/`.

## Limits

- Covers commercial banks, but not small finance, payments, regional rural, local area or co-operative banks. For those it gives no dates or amounts.
- Old-rules working days assume Monday to Saturday, except Sundays and 2nd and 4th Saturdays, with no local holidays.
- Payments made willingly, or under pressure before 2027, are not settled by the rules text. The bank decides.
- The Hindi text has not had a full review yet.
- Our own code stores nothing about your case. The assistant keeps your AI settings in your browser, and your chat goes to the AI provider you choose.
- If a Google AI Studio model is busy, try `models/gemini-3.5-flash-lite` in AI model settings.

## Run it yourself

Needs Node 22 or newer. From the repository folder:

```bash
git clone https://github.com/cognizant-ai-labs/agentic-web
cd rules
node ../agentic-web/skills/agentify-website/scripts/serve_site.mjs . --port 8090
```

In a second terminal, for the Helper (it calls the public Rules Desk):

```bash
cd helper
node ../agentic-web/skills/agentify-website/scripts/serve_site.mjs . --port 8091 --open-as localhost
```

Tests, in `rules/` or `helper/` (the kit cloned above is needed):

```bash
node --test "tests/*.test.mjs"
```

## Licence

Our code is under the [MIT licence](LICENSE). The `runtime/` folders, and files that started from the kit's templates, come from [agentic-web](https://github.com/cognizant-ai-labs/agentic-web) under Apache 2.0 (see `runtime/LICENSE.txt`).

Built in December 2026 by a solo developer, with AI help, for the Open Agentic Web Challenge.
