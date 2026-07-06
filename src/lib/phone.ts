import { z } from "zod"

const MESSAGES: Record<string, string> = {
  phoneRequired: "Mobil nömrə daxil edin",
  phoneFormat: "Düzgün telefon nömrəsi daxil edin",
}
const v = (key: string) => MESSAGES[key] ?? key

// ── Constants ──────────────────────────────────────────────────────────────────

export const AZ_PHONE_PREFIX = "+994"
export const AZ_LOCAL_DIGITS = 9
export const AZ_OPERATOR_CODES = ["10", "50", "51", "55", "99", "70", "77", "60"] as const

/** Strict regex — matches only fully normalized "+994XXXXXXXXX". */
export const AZ_PHONE_REGEX = /^\+994(10|50|51|55|99|70|77|60)\d{7}$/

/** Lenient regex — matches any of "+994", "994", "0" prefixes after stripping
 *  spaces / dashes / parens. */
export const AZ_PHONE_INPUT_REGEX = /^(\+994|994|0)(10|50|51|55|99|70|77|60)\d{7}$/

// ── Helpers ────────────────────────────────────────────────────────────────────

/** Strip whitespace, dashes, and parens. */
export function cleanPhone(input: string): string {
  return (input ?? "").replace(/[\s\-()]/g, "")
}

/** Pull the 9-digit local portion out of any accepted format.
 *  Returns "" when the input has no usable digits. */
export function extractAzLocalDigits(input: string): string {
  const cleaned = cleanPhone(input ?? "")
  const noPrefix = cleaned
    .replace(/^\+994/, "")
    .replace(/^994/, "")
    .replace(/^0/, "")
  return noPrefix.replace(/\D/g, "").slice(0, AZ_LOCAL_DIGITS)
}

/** True when the input parses to a valid Azerbaijan mobile number. */
export function isValidAzPhone(input: string | null | undefined): boolean {
  if (!input) return false
  return AZ_PHONE_INPUT_REGEX.test(cleanPhone(input))
}

/** Convert any accepted format to the canonical "+994XXXXXXXXX".
 *  Returns "" when the input is missing or has fewer than 9 local digits. */
export function normalizeAzPhone(input: string | null | undefined): string {
  if (!input) return ""
  const local = extractAzLocalDigits(input)
  return local.length === AZ_LOCAL_DIGITS ? `${AZ_PHONE_PREFIX}${local}` : ""
}

/** Pretty-print up-to-9 local digits as "50 123 45 67". */
export function formatAzLocalDigits(localDigits: string): string {
  const d = (localDigits ?? "").replace(/\D/g, "").slice(0, AZ_LOCAL_DIGITS)
  if (d.length === 0) return ""
  if (d.length <= 2) return d
  if (d.length <= 5) return `${d.slice(0, 2)} ${d.slice(2)}`
  if (d.length <= 7) return `${d.slice(0, 2)} ${d.slice(2, 5)} ${d.slice(5)}`
  return `${d.slice(0, 2)} ${d.slice(2, 5)} ${d.slice(5, 7)} ${d.slice(7, 9)}`
}

/** Pretty-print a stored full number ("+994501234567" → "+994 50 123 45 67"). */
export function formatAzPhoneForDisplay(input: string | null | undefined): string {
  const local = extractAzLocalDigits(input ?? "")
  if (!local) return ""
  return `${AZ_PHONE_PREFIX} ${formatAzLocalDigits(local)}`
}

// ── Zod schemas ────────────────────────────────────────────────────────────────

/** Required AZ phone — accepts any input format, emits "+994XXXXXXXXX". */
export const azPhoneRequired = z
  .string()
  .min(1, v("phoneRequired"))
  .transform(cleanPhone)
  .refine((val) => AZ_PHONE_INPUT_REGEX.test(val), v("phoneFormat"))
  .transform(normalizeAzPhone)

/** Optional AZ phone — empty stays empty (output `undefined`),
 *  non-empty must match the accepted formats. Emits "+994XXXXXXXXX" or `undefined`. */
export const azPhoneOptional = z
  .string()
  .optional()
  .transform((val) => (val ? cleanPhone(val) : ""))
  .refine((val) => val === "" || AZ_PHONE_INPUT_REGEX.test(val), v("phoneFormat"))
  .transform((val) => (val === "" ? undefined : normalizeAzPhone(val)))
