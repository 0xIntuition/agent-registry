import {
  createPublicClient,
  createWalletClient,
  defineChain,
  http,
} from 'viem'
import { privateKeyToAccount } from 'viem/accounts'
import { configureClient, API_URL_DEV } from '@0xintuition/graphql'
import {
  // intuitionTestnet,
  getMultiVaultAddressFromChainId,
} from '@0xintuition/sdk'
import dotenv from 'dotenv'
dotenv.config()

// Set Base Sepolia GraphQL endpoint
configureClient({
  apiUrl: API_URL_DEV
})

// This should be the logged in account (Metamask, etc)
const rawPrivateKey = process.env.PRIVATE_KEY
if (!rawPrivateKey) {
  throw new Error('Missing PRIVATE_KEY in environment. Create a .env with PRIVATE_KEY=...')
}

const normalizedPrivateKey = rawPrivateKey.startsWith('0x') ? rawPrivateKey : `0x${rawPrivateKey}`
if (!/^0x[0-9a-fA-F]{64}$/.test(normalizedPrivateKey)) {
  throw new Error('PRIVATE_KEY must be a 32-byte hex string (64 hex chars), with or without 0x')
}

export const account = privateKeyToAccount(normalizedPrivateKey as `0x${string}`)
console.log('Using account: ', account.address)

const intuitionTestnet = defineChain({
  id: 13579,
  name: 'Intuition testnet',
  nativeCurrency: {
    decimals: 18,
    name: 'Test Trust',
    symbol: 'tTRUST',
  },
  rpcUrls: {
    default: {
      http: ['https://testnet.rpc.intuition.systems/http'],
      webSocket: ['wss://testnet.rpc.intuition.systems/ws']
    },
  },
  blockExplorers: {
    default: {
      name: 'Intuition Explorer',
      url: 'https://testnet.explorer.intuition.systems',
    },
  },
  contracts: {
    multicall3: {
      address: '0xcA11bde05977b3631167028862bE2a173976CA11',
    },
  },
})

const walletClient = createWalletClient({
  chain: intuitionTestnet,
  transport: http(),
  account: account,
})

const publicClient = createPublicClient({
  chain: intuitionTestnet,
  transport: http(),
})

export const config: any = {
  walletClient,
  publicClient,
  address: getMultiVaultAddressFromChainId(intuitionTestnet.id),
}

