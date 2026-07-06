import { z } from "zod"

import { azPhoneOptional, azPhoneRequired } from "./phone"

const MESSAGES: Record<string, string> = {
  firstNameRequired: "Ad boş ola bilməz",
  lastNameRequired: "Soyad boş ola bilməz",
  emailRequired: "Email tələb olunur",
  emailInvalid: "Email formatı yanlışdır",
  courseEmailInvalid: "Düzgün email daxil edin",
  passwordRequired: "Şifrə tələb olunur",
  passwordStrength: "Şifrə ən azı 12 simvol, 1 böyük hərf, 1 kiçik hərf, 1 rəqəm və 1 xüsusi simvol içərməlidir",
  descriptionMax: "Təsvir 1000 simvoldan çox ola bilməz",
  titleRequired: "Başlıq boş ola bilməz",
  textRequired: "Sual mətni boş ola bilməz",
  gradeRequired: "Sinif boş ola bilməz",
}
const v = (key: string) => MESSAGES[key] ?? key

// ── Constants ──────────────────────────────────────────────────────────────────

/** Backend rule: 12+ chars, 1 uppercase, 1 lowercase, 1 digit, 1 special char. */
export const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{12,}$/

// ── Reusable field validators ──────────────────────────────────────────────────

/** Trimmed required name (first/last). Mirrors backend @NotBlank. */
export function nameSchema(messageKey: string) {
  return z
    .string()
    .transform((val) => (val ?? "").trim())
    .refine((val) => val.length > 0, { error: () => v(messageKey) })
}

/** Required email — split into "required" + "format" messages. */
export function emailSchema(requiredKey = "emailRequired", invalidKey = "emailInvalid") {
  return z
    .string()
    .transform((val) => (val ?? "").trim())
    .refine((val) => val.length > 0, { error: () => v(requiredKey) })
    .refine((val) => val.length === 0 || z.string().email().safeParse(val).success, { error: () => v(invalidKey) })
}

/** Optional email — validates format only when non-empty. Empty → undefined. */
export function emailOptionalSchema(invalidKey = "courseEmailInvalid") {
  return z
    .string()
    .optional()
    .transform((val) => (val ?? "").trim())
    .refine((val) => val === "" || z.string().email().safeParse(val).success, { error: () => v(invalidKey) })
    .transform((val) => (val === "" ? undefined : val))
}

/** Strong password — backend rule. NOT trimmed. */
export const passwordSchema = z
  .string()
  .min(1, { error: () => v("passwordRequired") })
  .regex(PASSWORD_REGEX, { error: () => v("passwordStrength") })

/** AZ-strict phone — required. Uses lib/phone normalization. */
export const phoneRequired = azPhoneRequired

/** AZ-strict phone — optional. Empty → undefined. */
export const phoneOptional = azPhoneOptional

/** Optional bounded description (default max 1000). */
export function descriptionSchema(max = 1000, messageKey = "descriptionMax") {
  return z
    .string()
    .optional()
    .transform((val) => (val ?? "").trim())
    .refine((val) => val.length <= max, { error: () => v(messageKey) })
    .transform((val) => (val === "" ? undefined : val))
}

/** Plain optional trimmed string; empty becomes undefined. */
export const optionalTrimmed = z
  .string()
  .optional()
  .transform((val) => {
    const trimmed = (val ?? "").trim()
    return trimmed === "" ? undefined : trimmed
  })

// ── Composed user schemas ──────────────────────────────────────────────────────

/** Create flow — strict server-aligned rules. */
export const userCreateBaseSchema = z.object({
  firstName: nameSchema("firstNameRequired"),
  lastName:  nameSchema("lastNameRequired"),
  email:     emailSchema(),
  phone:     phoneOptional,
  password:  passwordSchema,
})

/** Edit flow — only the fields editable post-creation. */
export const userEditBaseSchema = z.object({
  firstName: nameSchema("firstNameRequired"),
  lastName:  nameSchema("lastNameRequired"),
  phone:     phoneOptional,
})

/** Unified shape used for the modal `defaultValues` / FormValues type.
 *  Validation is delegated at runtime to userCreateBaseSchema (create mode)
 *  or userEditBaseSchema (edit mode) via a dynamic resolver. */
export const userFormBaseSchema = z.object({
  firstName: z.string(),
  lastName:  z.string(),
  email:     z.string().optional(),
  phone:     z.string().optional(),
  password:  z.string().optional(),
})

/** Backwards-compat re-export. */
export const phoneValidation = phoneOptional
