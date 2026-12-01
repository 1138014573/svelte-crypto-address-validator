# svelte-crypto-address-validator

Lightweight MIT-licensed Svelte 4/5 action and validator wrapping [`multichain-memo-address-validator`](https://www.npmjs.com/package/multichain-memo-address-validator) for real-time cryptocurrency address & destination memo validation.

## Install
```bash
npm install svelte-crypto-address-validator
```

## Usage in Svelte
```svelte
<script>
  import { cryptoAddressValidator } from 'svelte-crypto-address-validator';
  let chain = 'ton';
  let memo = '';
  let status = null;
</script>

<input
  use:cryptoAddressValidator={{ chain, memo }}
  on:validation={(e) => (status = e.detail)}
  placeholder="Paste wallet address..."
/>
```

## Documentation & License
- Specification & Live Validator: https://allswap.io/tools/address-validator
- License: MIT
