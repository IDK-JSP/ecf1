import { z } from "zod";

export const loginSchema = z.object({
  name: z.string({ error: "Un nom est requis" }),
  password: z
    .string({ error: "Un mot de passe est requis" })
    .min(8, "Le mot de passe doit faire au moins 8 caractère"),
});
export const registerSchema = z.object({
  name: z.string().min(3).max(50),
  password: z.string().min(4).max(72),
});
