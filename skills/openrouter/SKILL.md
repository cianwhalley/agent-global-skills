---
name: openrouter
description: >-
  Creative writing, still images, and short video through OpenRouter when Grok
  is the wrong tool. Use for stories, marketing copy, a Sol or Opus draft, Flux
  images, or Veo video. Do not use for code, ops, summaries, or Slack judgment.
  Auth is the Agent Vault OpenRouter key. Do not log in to an OpenRouter CLI
  and do not paste the key.
---

# OpenRouter (writing and media only)

Grok on the Cursor Ultra plan does the agent work. OpenRouter is for the jobs Grok is weak at.

| Task | Model |
|------|--------|
| `write` | `openai/gpt-6.2-sol` |
| `write-opus` | `anthropic/claude-opus-5.5` |
| `image` | `black-forest-labs/flux-3-image` |
| `image-cheap` | `black-forest-labs/flux-3-image-klein` |
| `video` | `google/veo-3.1-fast` (ask first) |

## Auth

The vault injects `OPENROUTER_API_KEY` as a bearer token for `openrouter.ai`. The script sends a dummy bearer. The proxy replaces it. Do not print the key. Do not `openrouter login`. Do not read a key from disk.

Source the hub `scripts/vault-env.sh` first so the vault is the one this face owns (`ctci-vault` or `ct-hello-vault`). Both vaults hold the same key and the `openrouter` service.

## Command

```bash
source scripts/vault-env.sh
bash ~/.cursor/skills/openrouter/bin/or-call write "Two sentences in the voice of a tired harbor pilot."
bash ~/.cursor/skills/openrouter/bin/or-call write-opus "Same brief, Claude's voice."
bash ~/.cursor/skills/openrouter/bin/or-call image "A lake seen through a modern living room, photoreal."
bash ~/.cursor/skills/openrouter/bin/or-call video "A 4 second clip of that room at dusk." --yes
```

`video` refuses without `--yes`.

The command prints the text, or the path of a saved image. It does not post to Slack by itself.
