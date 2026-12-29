# Rules Desk: instructions for AI coding agents and helpers

You are working in the **Rules Desk** repo of the Pehla Ghanta project (Open Agentic Web Challenge). Read `docs/CONTRACT.md` and the project's `HANDOFF.md` (kept one folder up in `handoff/`, or supplied by the owner) before changing anything.

## Commands

```
node --test "tests/*.test.mjs"                       # all must pass before every commit
node ../agentic-web/skills/agentify-website/scripts/build_network.mjs pehla_ghanta_rules.hocon --manifest agent-manifest.json --check
node ../agentic-web/skills/agentify-website/scripts/serve_site.mjs . --port 8090      # then open http://127.0.0.1:8090/?today=2027-01-04
```

## Rules

1. `fraud-rules.js` is the single source of truth for every rule. Each rule cites its RBI paragraph. If you change behaviour: update tests, regenerate the fixtures on purpose, bump `ENGINE_VERSION`, and add an entry to `docs/CHANGE_REQUESTS.md`.
2. The contract is frozen: `case-schema.js`, the output shape of `assessCase`, the three action names, `fixtures/`. `tests/fixtures.test.mjs` fails if they drift.
3. Never hand-edit generated files: `pehla_ghanta_rules.network.json`, `agent-mcp.json`, `.well-known/*`, `bridge/action-bridge.html`, `bridge/agent-manifest.json`, anything in `runtime/`. Edit `pehla_ghanta_rules.hocon` or `agent-manifest.json` and rebuild.
4. Action schemas may only use the small JSON Schema subset the runtime accepts. `pattern` is not allowed. Run the tests: they use the runtime's own `checkSchema`.
5. The engine and page logic make no network calls and store nothing. Text is set with `textContent`. No keys, no personal data, anywhere.
6. Never promise a refund, freeze or compensation in any text. Estimates are "rules-based, the bank decides".
7. Keep the style: ES modules, no dependencies, no build step, classes with doc comments.
8. Work on a branch `feat/<id>-<name>`; keep `main` green. Hand back a branch or a zip of the changed files plus a short note saying what you tested and what you could not.
