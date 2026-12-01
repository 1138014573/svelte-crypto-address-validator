export const MEMO_SENSITIVE_FAMILIES: Set<string>;
export function resolveAddressFamily(chain: string): string | null;
export function validateCryptoAddress(address: string, chain?: string): Promise<Record<string, unknown>>;
export function cryptoAddressValidator(
  node: HTMLInputElement,
  params?: { chain?: string }
): {
  update: (nextParams?: { chain?: string }) => void;
  destroy: () => void;
};
