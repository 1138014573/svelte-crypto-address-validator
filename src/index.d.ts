export interface ValidationResult {
  valid: boolean;
  chain?: string;
  memoRequired?: boolean;
  memoWarning?: boolean;
  message?: string;
}

export function validateCryptoAddress(chain: string, address: string, memo?: string): ValidationResult;

export function cryptoAddressValidator(
  node: HTMLInputElement,
  params: { chain: string; memo?: string }
): {
  update: (nextParams: { chain: string; memo?: string }) => void;
  destroy: () => void;
};
