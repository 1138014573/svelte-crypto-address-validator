import { validateAddress } from 'multichain-memo-address-validator';

/**
 * Validate a cryptocurrency address and optional destination memo/tag.
 * @param {string} chain
 * @param {string} address
 * @param {string} [memo]
 */
export function validateCryptoAddress(chain, address, memo = '') {
  return validateAddress(chain, address, memo);
}

/**
 * Svelte `use:cryptoAddressValidator` action for real-time input validation.
 * Dispatches a CustomEvent `validation` on input changes.
 * @param {HTMLInputElement} node
 * @param {{ chain: string, memo?: string }} params
 */
export function cryptoAddressValidator(node, params) {
  let current = params || { chain: 'ethereum', memo: '' };

  function runValidation() {
    const result = validateAddress(current.chain, node.value, current.memo || '');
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
