import { z } from "zod";

export const registerSchema = z.object({
  name: z
    .string({ error: "Un nom est requis" })
    .min(2, "Le nom doit faire au moins 2 caractères"),
  password: z
    .string({ error: "Un mot de passe est requis" })
    .min(8, "Le mot de passe doit faire au moins 8 caractères"),
});
