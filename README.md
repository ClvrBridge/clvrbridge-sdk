# @clvrbridge/sdk

Smart routing SDK for crypto wallets. Compare 21 providers in real time and route every trade to the best price.

## Quick Start

```bash
npm install @clvrbridge/sdk



import { CLVRBRIDGE } from '@clvrbridge/sdk';

const clvrbridge = new CLVRBRIDGE({
  apiKey: 'clvr_live_xxxxxxxxxxxx',
});

// Buy $500 BTC — routed to the best price across 12 providers
const quote = await clvrbridge.buy({
  fiatCurrency: 'USD',
  fiatAmount: 500,
  cryptoCurrency: 'BTC',
  walletAddress: '0x...',
});

console.log(quote.bestQuote);
// {
//   provider: 'hodlhodl:buy',
//   toAmount: 0.0018,
//   fee: 1.00,
//   ...
// }

// Execute the trade
const order = await clvrbridge.execute({
  provider: quote.bestQuote.provider,
  quote: quote.bestQuote,
  walletAddress: '0x...',
});