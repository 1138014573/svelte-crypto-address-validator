import {
  inspectAddress,
  isValidAddress,
  MEMO_SENSITIVE_FAMILIES,
  resolveAddressFamily
} from 'multichain-memo-address-validator';

export { MEMO_SENSITIVE_FAMILIES, resolveAddressFamily };

/**
 * Validate and inspect a cryptocurrency address (async).
 * @param {string} address
 * @param {string} [chain]
 */
export async function validateCryptoAddress(address, chain) {
  return inspectAddress(address, chain);
}

/**
 * Svelte `use:cryptoAddressValidator` action for real-time input validation.
 * Dispatches a CustomEvent `validation` on input changes.
 * @param {HTMLInputElement} node
 * @param {{ chain?: string }} [params]
 */
export function cryptoAddressValidator(node, params = {}) {
  let current = params || {};

  async function runValidation() {
    const value = node.value.trim();
    if (!value) {
      node.removeAttribute('aria-invalid');
      return;
    }
    const valid = await isValidAddress(value, current.chain);
    const details = await inspectAddress(value, current.chain);
    node.setAttribute('aria-invalid', valid ? 'false' : 'true');
    node.dispatchEvent(new CustomEvent('validation', { detail: { valid, ...details } }));
  }

  node.addEventListener('input', runValidation);
  runValidation();

  return {
    update(nextParams) {
      current = nextParams || {};
      runValidation();
    },
    destroy() {
      node.removeEventListener('input', runValidation);
    }
  };
}
