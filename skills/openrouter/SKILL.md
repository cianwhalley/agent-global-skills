---
name: openrouter
description: >-
  Use this skill when the user says write, write-opus, Sol, Opus, creative
  writing, rewrite this CV, cover letter, marketing copy, story, Flux image,
  or Veo video. write and write-opus are commands in this skill, not separate
  skills. Do not use for code, ops, summaries, or Slack judgment. Auth is the
  Agent Vault OpenRouter key. Do not log in to an OpenRouter CLI.
---

# OpenRouter (writing and media only)

## When to use this skill

Use this skill as soon as the user asks for any of these:

- `write` or Sol. Creative prose, a CV, a cover letter, marketing copy, a story.
- `write-opus` or Opus. The same job in Claude's voice.
- `image` or Flux. A still.
- `image-cheap`. A thumbnail or draft still.
- `video` or Veo. A short clip. Ask before spending, then pass `--yes`.

There is one skill, `openrouter`. Do not look for skill folders named `write` or `write-opus`.

Do not use it for code, ops, summaries, extracts, or ordinary Slack judgment. Grok does those.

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
