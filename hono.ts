/**
 * Receipt verification.
 * In production this calls the x402 facilitator to verify the on-chain payment.
 * This is a simplified implementation — use @x402/express for production.
 */

import { DEFAULT_FACILITATOR } from './types'

export interface VerifyResult {
  valid: boolean
  reason?: string
}

/**
 * Verify an x402 payment receipt.
 * Calls the facilitator's /verify endpoint.
 */
export async function verifyReceipt(
  receipt: string,
  resource: string,
  facilitatorUrl = DEFAULT_FACILITATOR
): Promise<VerifyResult> {
  // In a real implementation, this decodes the EIP-712 signed receipt
  // and verifies the on-chain ERC-3009 transferWithAuthorization.
  // For demo purposes we accept any non-empty receipt.
  if (!receipt || receipt.trim() === '') {
    return { valid: false, reason: 'Empty receipt' }
  }
  // TODO: integrate with facilitator verify endpoint
  // const res = await fetch(`${facilitatorUrl}/verify`, {
  //   method: 'POST',
  //   body: JSON.stringify({ receipt, resource }),
  //   headers: { 'Content-Type': 'application/json' },
  // })
  // return res.json()
  return { valid: true }
}
