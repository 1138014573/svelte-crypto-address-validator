import test from 'node:test';
import assert from 'node:assert/strict';
import { validateCryptoAddress, MEMO_SENSITIVE_FAMILIES } from '../src/index.js';

test('validates Ethereum address via multichain-memo-address-validator', async () => {
  const res = await validateCryptoAddress('0x71C7656EC7ab88b098defB751B7401B5f6d8976F', 'eth');
  assert.equal(res.valid, true);
});

test('flags invalid Bitcoin address', async () => {
  const res = await validateCryptoAddress('bc1invalid', 'btc');
  assert.equal(res.valid, false);
});

test('exposes MEMO_SENSITIVE_FAMILIES set', () => {
  assert.equal(MEMO_SENSITIVE_FAMILIES.has('ton'), true);
  assert.equal(MEMO_SENSITIVE_FAMILIES.has('xrp'), true);
});
