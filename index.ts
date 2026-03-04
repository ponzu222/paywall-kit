export interface PaywallOptions {
  /** USDC amount per request, e.g. 0.01 = $0.01 */
  price: number
  /** Your receiving wallet address */
  receiver: string
  /** Network to accept payment on. Default: base-mainnet */
  network?: string
  /** Human-readable description shown in wallet prompts */
  description?: string
  /** x402 facilitator URL. Default: Coinbase facilitator */
  facilitator?: string
}

export interface X402Accept {
  scheme: string
  network: string
  maxAmountRequired: string
  resource: string
  description: string
  mimeType: string
  payTo: string
  maxTimeoutSeconds: number
  asset: string
  extra?: Record<string, string>
}

export interface X402Response {
  error: string
  x402Version: number
  accepts: X402Accept[]
}

// USDC contract addresses
export const USDC_BASE_MAINNET = '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913'
export const USDC_BASE_SEPOLIA = '0x036CbD53842c5426634e7929541eC2318f3dCF7e'

export const DEFAULT_FACILITATOR = 'https://facilitator.x402.org'
