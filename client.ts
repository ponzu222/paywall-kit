/**
 * paywall-kit — Express middleware
 */
import type { Request, Response, NextFunction } from 'express'
import { verifyReceipt } from './verify'
import {
  PaywallOptions, X402Response,
  USDC_BASE_MAINNET, USDC_BASE_SEPOLIA, DEFAULT_FACILITATOR
} from './types'

export { PaywallOptions } from './types'

/**
 * Express middleware that gates a route behind an x402 payment.
 *
 * @example
 * app.get('/api/data', paywall({ price: 0.01, receiver: '0x...' }), handler)
 */
export function paywall(opts: PaywallOptions) {
  const {
    price,
    receiver,
    network = 'base-mainnet',
    description = 'API access',
    facilitator = DEFAULT_FACILITATOR,
  } = opts

  const asset = network === 'base-mainnet' ? USDC_BASE_MAINNET : USDC_BASE_SEPOLIA
  const amountInMicroUSDC = String(Math.round(price * 1_000_000))

  return async (req: Request, res: Response, next: NextFunction) => {
    const receipt = req.headers['x-402-receipt'] as string | undefined

    if (!receipt) {
      const body: X402Response = {
        error: 'Payment required',
        x402Version: 1,
        accepts: [{
          scheme: 'exact',
          network,
          maxAmountRequired: amountInMicroUSDC,
          resource: req.path,
          description,
          mimeType: 'application/json',
          payTo: receiver,
          maxTimeoutSeconds: 300,
          asset,
          extra: { name: 'USD Coin', version: '2' },
        }],
      }
      return res.status(402).json(body)
    }

    const { valid, reason } = await verifyReceipt(receipt, req.path, facilitator)
    if (!valid) {
      return res.status(402).json({ error: 'Invalid receipt', reason })
    }

    next()
  }
}
