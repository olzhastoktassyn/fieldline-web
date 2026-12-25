# FieldLine Web

An open agentic website that helps growers narrow down crop problems. Built for the Open Agentic Web Challenge.

- The page works on its own: choose a crop, describe what you see, get possible causes, a field check and a next step.
- The assistant uses the same rules and reference cards through site actions.
- Other agentic websites can call `<site>/fieldline_agronomy`. They get two reads and never see notes.
- A mention of chemical exposure stops the search and points to emergency help. The cards contain no doses.

## Run and check

`SKILL_DIR` is `skills/agentify-website` in https://github.com/cognizant-ai-labs/agentic-web.

    node SKILL_DIR/scripts/build_network.mjs fieldline_agronomy.hocon --manifest agent-manifest.json
    node --test "tests/*.test.mjs"
    node SKILL_DIR/scripts/serve_site.mjs . --port 8080

## Limits

- The cards have not been reviewed by a field agronomist.
- English only.
- The assistant needs the visitor's own LLM key. The rest of the page does not.
- Not yet tested with a real model.

`runtime/` comes from the challenge repository (Apache License 2.0, see `runtime/LICENSE.txt`). Built with help from Claude, an AI assistant.

## Licence

Apache License 2.0. See `LICENSE`.
