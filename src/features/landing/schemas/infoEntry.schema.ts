import { z } from "zod"
import { nameSchema, phoneRequired } from "@/lib/validators"

export const infoEntrySchema = z.object({
  firstName: nameSchema("firstNameRequired"),
  lastName: nameSchema("lastNameRequired"),
  phone: phoneRequired,
  grade: z.string().min(1, "Sinif seçilməlidir"),
})

export type InfoEntryFormValues = z.input<typeof infoEntrySchema>
export type InfoEntryFormOutput = z.output<typeof infoEntrySchema>
