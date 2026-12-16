/**
 * Security boundary for client-side E2EE.
 * Intentionally fail-closed until the OpenPGP protocol, key verification,
 * recovery format, and interoperability tests receive security review.
 */
export type EncryptionMode = "standard" | "e2ee";

export class E2EEUnavailableError extends Error {
  constructor() {
    super("E2EE is not enabled in this starter. Do not label messages encrypted.");
    this.name = "E2EEUnavailableError";
  }
}

export async function encryptForVerifiedRecipient(_plaintext: Uint8Array, _recipientFingerprint: string): Promise<Uint8Array> {
  throw new E2EEUnavailableError();
}

export async function decryptForLocalUser(_ciphertext: Uint8Array): Promise<Uint8Array> {
  throw new E2EEUnavailableError();
}
