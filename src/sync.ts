import { sync } from '@0xintuition/sdk'
import { config } from './setup'

async function main() {

  const url = process.argv[2]
  if (!url) {
    throw new Error('Usage: pnpm tsx src/sync.ts <A2A_JSON_URL>')
  }

  const res = await fetch(url)
  if (!res.ok) {
    throw new Error(`Failed to fetch A2A card: ${res.status} ${res.statusText}`)
  }
  const card: any = await res.json()

  const topKey = card?.name
  if (typeof topKey !== 'string' || topKey.trim() === '') {
    throw new Error('A2A JSON must contain a non-empty string "name" to use as the key')
  }

  const entry: any = {}
  if (card.name) entry.name = card.name
  if (card.description) entry.description = card.description
  if (card.url) entry.url = card.url
  if (Array.isArray(card.capabilities) && card.capabilities.length > 0) entry.capabilities = card.capabilities

  const data = {
    [topKey]: entry,
  }

  console.log('Syncing data...')
  await sync(config, data)
  console.log('Done.')

}

main().catch(e => console.error(e))


