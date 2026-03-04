<div align="center">

# 💸 paywall-kit

**Drop-in x402 payment middleware for Express and Hono**

[![x402](https://img.shields.io/badge/x402-protocol-06B6D4?style=flat-square)](https://x402.org)
[![Built on Base](https://img.shields.io/badge/Built%20on-Base-0052FF?style=flat-square&logo=coinbase&logoColor=white)](https://base.org)
[![npm](https://img.shields.io/badge/npm-paywall--kit-CB3837?style=flat-square)](https://npmjs.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

*Monetize any API endpoint in one line. Pay in USDC on Base.*

</div>

---

## What is this?

`paywall-kit` wraps the [x402 protocol](https://x402.org) into a single, ergonomic middleware you can drop into any Express or Hono server. Any route you protect returns `402 Payment Required` until the caller pays in USDC on Base.

```
Client  ──►  GET /api/data          ──►  Your server
        ◄──  402 + payment details  ◄──
        
Client pays via x402 facilitator (Coinbase / Cloudflare)

Client  ──►  GET /api/data + X-402-Receipt  ──►  Your server
        ◄──  200 + data                     ◄──
```

No API keys. No subscriptions. No billing dashboards. Just one HTTP header.

---

## Install

```bash
npm install paywall-kit
# or
pnpm add paywall-kit
```

---

## Usage

### Express

```typescript
import express from 'express'
import { paywall } from 'paywall-kit'

const app = express()

// Protect a single route — $0.01 USDC per request
app.get('/api/report',
  paywall({ price: 0.01, receiver: '0xYourWallet' }),
  (req, res) => res.json({ report: 'your data here' })
)

// Protect an entire router
app.use('/api/premium',
  paywall({ price: 0.05, receiver: '0xYourWallet', description: 'Premium API' }),
  premiumRouter
)

app.listen(3000)
```

### Hono

```typescript
import { Hono } from 'hono'
import { paywallHono } from 'paywall-kit/hono'

const app = new Hono()

app.use('/paid/*', paywallHono({ price: 0.01, receiver: '0xYourWallet' }))

app.get('/paid/data', (c) => c.json({ secret: 42 }))

export default app
```

### Calling a paywalled endpoint (client side)

```typescript
import { fetchWithPayment } from 'paywall-kit/client'

const data = await fetchWithPayment('https://api.example.com/api/report', {
  wallet: yourWalletClient,  // viem WalletClient
})
console.log(data)  // { report: '...' }
```

---

## Options

```typescript
interface PaywallOptions {
  price:        number        // USDC amount (e.g. 0.01 = $0.01)
  receiver:     string        // Your wallet address (0x...)
  network?:     string        // default: 'base-mainnet'
  description?: string        // Shown to payer in wallet prompt
  facilitator?: string        // default: Coinbase facilitator
}
```

---

## 402 Response Shape

When a request arrives without a valid receipt, the middleware returns:

```json
{
  "error": "Payment required",
  "x402Version": 1,
  "accepts": [{
    "scheme": "exact",
    "network": "base-mainnet",
    "maxAmountRequired": "10000",
    "resource": "/api/report",
    "description": "...",
    "mimeType": "application/json",
    "payTo": "0x...",
    "maxTimeoutSeconds": 300,
    "asset": "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913"
  }]
}
```

This is fully compliant with the [x402 spec](https://x402.org).

---

## Full Example

```bash
git clone https://github.com/YOUR_USERNAME/paywall-kit
cd paywall-kit/example
npm install
cp .env.example .env
# Add your RECEIVER_ADDRESS and X402_FACILITATOR_URL
npm run dev
```

Then test it:

```bash
# Without payment — 402
curl http://localhost:3000/api/data

# Simulate payment receipt
curl http://localhost:3000/api/data \
  -H "X-402-Receipt: demo_receipt_here"
```

---

## Project Structure

```
paywall-kit/
├── src/
│   ├── index.ts          Express middleware (paywall)
│   ├── hono.ts           Hono middleware (paywallHono)
│   ├── client.ts         Client-side fetchWithPayment helper
│   ├── verify.ts         Receipt verification logic
│   └── types.ts          Shared TypeScript types
├── example/
│   ├── server.ts         Express demo server
│   └── client.ts         Demo client
└── README.md
```

---

## Roadmap

- [x] Express middleware
- [x] Hono middleware
- [x] Client-side fetch helper
- [x] Receipt verification
- [ ] Next.js App Router middleware
- [ ] Fastify plugin
- [ ] Price in ETH (not just USDC)
- [ ] Dynamic pricing callback

---

## Related

- [x402 protocol](https://x402.org)
- [coinbase/x402](https://github.com/coinbase/x402)
- [awesome-x402](https://github.com/Merit-Systems/awesome-x402)
- [Base docs](https://docs.base.org)

---

## License

MIT
