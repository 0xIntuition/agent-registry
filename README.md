# Agent Registry (Intuition) — Sync and Search with A2A Cards

Build and discover agents on the Intuition graph with a minimal workflow:

- Sync an A2A-compliant JSON card to Intuition (creates missing atoms/triples)
- Search for agents by name, filtered by a trusted account

Why run this?

- Publish your agent to a shared, verifiable, queryable knowledge graph
- Improve discoverability and provenance for your agent metadata and capabilities
- Compose with other apps using the same open registry

## Requirements

- Node 20+
- pnpm 10.12.4 (via Corepack)
- Network access (Intuition dev GraphQL + testnet RPC)

```bash
node -v
corepack enable && corepack prepare pnpm@10.12.4 --activate
```

## Install

```bash
pnpm i
```

## Environment

Create a `.env` and set your private key (used to sign sync transactions):

```bash
printf "PRIVATE_KEY=0xYOUR_PRIVATE_KEY_HEX\n" > .env
```

`.env` is gitignored. The key may be provided with or without the `0x` prefix.

Note: Syncing writes to Intuition testnet; your key may need testnet funds (tTRUST).

## A2A card format

Both scripts take an A2A-compliant JSON card URL. Minimal example:

```json
{
  "name": "Claude",
  "description": "Your ultimate AI assistant",
  "url": "https://agent.example.com/a2a",
  "capabilities": ["web_search", "defi"]
}
```

Required: `name` (string). Optional: `description`, `url`, `capabilities` (array).

## Scripts

### Sync: register/update an agent

Takes a URL to an A2A JSON card, uses `name` as the top-level key, and includes only present fields among `name`, `description`, `url`, `capabilities`.

```bash
pnpm tsx src/sync.ts https://example.com/a2a.json
```

Behavior:
- Builds `{ [name]: { ...present fields... } }`
- Creates any missing atoms/triples on Intuition testnet

### Search: find an agent by name

Takes a URL to an A2A JSON card, reads its `name`, and searches for that name while scoping to your account as a trusted source.

```bash
pnpm tsx src/search.ts https://example.com/a2a.json
```

Output: prints the result object with matched entries.

## Troubleshooting

- Ensure `PRIVATE_KEY` is set in `.env` and properly formatted (32-byte hex)
- Confirm network access; retries may be needed if RPC/GraphQL endpoints are transient
- If your sync fails due to gas, fund the testnet account with tTRUST
