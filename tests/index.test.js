import test from 'node:test';
import assert from 'node:assert/strict';
import { validateCryptoAddress } from '../src/index.js';

test('validates Ethereum address via multichain-memo-address-validator', () => {
  const res = validateCryptoAddress('ethereum', '0x71C7656EC7ab88b098defB751B7401B5f6d8976F');
  assert.equal(res.valid, true);
});

test('flags invalid Bitcoin address', () => {
  const res = validateCryptoAddress('bitcoin', 'bc1invalid');
  assert.equal(res.valid, false);
});
