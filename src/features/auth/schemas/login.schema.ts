import { z } from "zod"

export const loginSchema = z.object({
  email: z.string().min(1, "E-poçt boş ola bilməz").email("E-poçt düzgün formatda deyil"),
  password: z.string().min(1, "Şifrə boş ola bilməz"),
})

export type LoginFormValues = z.infer<typeof loginSchema>
