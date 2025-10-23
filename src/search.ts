import { search } from '@0xintuition/sdk'
import { account } from './setup'

async function main() {

  // the search function takes an array of required key/value pairs
  // and an array of trusted account addresses 

  const url = process.argv[2]
  if (!url) {
    throw new Error('Usage: pnpm tsx src/search.ts <A2A_JSON_URL>')
  }

  const res = await fetch(url)
  if (!res.ok) {
    throw new Error(`Failed to fetch A2A card: ${res.status} ${res.statusText}` )
  }
  const card: any = await res.json()
  const agentName = card?.name
  if (typeof agentName !== 'string' || agentName.trim() === '') {
    throw new Error('A2A JSON must contain a non-empty string "name"')
  }

  console.log('Searching...')
  const result = await search([
    { name: agentName }
  ], [account.address])

  console.dir(result, { depth: 10 })

}

main().catch(e => console.error(e))


