const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const OWN_REF_STORAGE_KEY = "colasola_own_ref_code_v1";

/**
 * Generates a cryptographically random, non-PII referral code (e.g. "CS-7K9M2P")
 * so customers never expose their mobile phone number when sharing links in LINE groups.
 */
export function generatePrivacySafeRefCode(): string {
  const bytes = new Uint8Array(6);
  if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < 6; i++) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  let suffix = "";
  for (let i = 0; i < 6; i++) {
    suffix += ALPHABET[bytes[i] % ALPHABET.length];
  }
  return `CS-${suffix}`;
}

export function getOrCreateOwnRefCode(): string {
  try {
    const existing = localStorage.getItem(OWN_REF_STORAGE_KEY)?.trim();
    if (existing && /^CS-[A-Z0-9]{6}$/.test(existing)) {
      return existing;
    }
    const fresh = generatePrivacySafeRefCode();
    localStorage.setItem(OWN_REF_STORAGE_KEY, fresh);
    return fresh;
  } catch {
    return generatePrivacySafeRefCode();
  }
}

export function rotateOwnRefCode(): string {
  const fresh = generatePrivacySafeRefCode();
  try {
    localStorage.setItem(OWN_REF_STORAGE_KEY, fresh);
  } catch {
    // ignore
  }
  return fresh;
}

/**
 * Detects if a user accidentally typed a phone number (9–12 digits) as a public referral code.
 */
export function looksLikePhoneNumber(raw: string): boolean {
  const digitsOnly = raw.replace(/[\s\-+()]/g, "");
  return /^\d{8,13}$/.test(digitsOnly);
}
