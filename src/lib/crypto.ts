/**
 * Cryptographic helpers using browser-native Web Crypto API.
 * Real SHA-256 hashing for tamper-evident record verification.
 */

export async function calculateSha256(text: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(text);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
}

export async function computeBatchFingerprint(fingerprints: string[]): Promise<string> {
  const concatenated = fingerprints.join(':');
  return calculateSha256(concatenated);
}
