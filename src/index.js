import {
  inspectAddress,
  isValidAddress,
  MEMO_SENSITIVE_FAMILIES,
  resolveAddressFamily
} from 'multichain-memo-address-validator';

export { MEMO_SENSITIVE_FAMILIES, resolveAddressFamily };

/**
 * Validate and inspect a cryptocurrency address (async).
 * @param {string} chain
 * @param {string} address
 */
export async function validateCryptoAddress(chain, address) {
  const valid = await isValidAddress(chain, address);
  const details = await inspectAddress(chain, address);
  return { valid, ...(details || {}) };
}

/**
 * Svelte `use:cryptoAddressValidator` action for real-time input validation.
 * Dispatches a CustomEvent `validation` on input changes.
 * @param {HTMLInputElement} node
 * @param {{ chain: string }} params
 */
export function cryptoAddressValidator(node, params = { chain: 'ethereum' }) {
  let current = params || { chain: 'ethereum' };

  async function runValidation() {
    const value = node.value.trim();
    if (!value) {
      node.removeAttribute('aria-invalid');
      return;
    }
    const result = await validateCryptoAddress(current.chain, value);
    node.setAttribute('aria-invalid', result.valid ? 'false' : 'true');
    node.dispatchEvent(new CustomEvent('validation', { detail: result }));
  }

  node.addEventListener('input', runValidation);
  runValidation();

  return {
    update(nextParams) {
      current = nextParams || current;
      runValidation();
    },
    destroy() {
      node.removeEventListener('input', runValidation);
    }
  };
}
