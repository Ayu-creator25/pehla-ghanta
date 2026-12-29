# Pehla Ghanta Rules Desk

A public open agentic website with the RBI rules for the first hours after online banking fraud in India. It works out which rules apply by transaction date, the report-by date, the bank's response date, the small-value compensation estimate and what to do first. It is rules-based code: no AI decides the verdict. An assistant on the page explains the result in English or Hindi, using the visitor's own LLM key. Other agent sites can ask this desk through its action bridge (`assess_case`, `get_rules_summary`, `get_reporting_steps`), after their visitor agrees.

It stores nothing, files nothing and gives no legal advice.

## Run it

From this folder, with the official kit cloned next to it as `../agentic-web`:

```shell
node --test "tests/*.test.mjs"
node ../agentic-web/skills/agentify-website/scripts/build_network.mjs pehla_ghanta_rules.hocon --manifest agent-manifest.json --check
node ../agentic-web/skills/agentify-website/scripts/serve_site.mjs . --port 8090
```

Open the address it prints. Use the local server: browsers do not run JavaScript modules from `file://` pages. To use the assistant, open **AI model settings** and add your own LLM key. The form and the rules work without a key.

## Where the rules come from

- `RBI/2026-27/167`, the Third Amendment Directions of 24 June 2026: transactions on or after 1 January 2027. Paragraphs 4(15A), 76G to 76U, Annex II(1).
- `RBI/2025-26/170`, Responsible Business Conduct Directions 2025 (updated 1 October 2026), paragraphs 64 to 76: transactions before 1 January 2027.

Every rule in `fraud-rules.js` names its paragraph. Steps in `reporting-steps.js` say whether they are named in the RBI text or come from other pages that need checking.

## Files

- `fraud-rules.js`: the rules engine. Plain code, tested against RBI's own worked example.
- `reporting-steps.js`: where to report, with how each step is sourced.
- `script.js`: the page and the page object `App.page` that the actions call.
- `case-schema.js`: the input of `assess_case`, shared by the page and the bridge.
- `site-actions.js`: the three read actions on this page.
- `bridge/bridge-actions.js`: the same reads, shared with every site (`callerOrigins: ["*"]`). They return only public rules and a result computed from what the caller sends.
- `pehla_ghanta_rules.hocon`: the network's source. `pehla_ghanta_rules.network.json`, `agent-mcp.json`, `.well-known/`, `bridge/action-bridge.html` and `bridge/agent-manifest.json` are generated from it and the manifest: do not edit them by hand, rebuild.
- `agent-manifest.json`, `links.json`: the public files that describe the network.
- `runtime/`: the browser runtime, copied unchanged from the agentify-website skill.
- `tests/`: Node tests (rules engine, actions, bridge, published files).
