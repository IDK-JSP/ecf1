import { z } from "zod";

export const createStockSchema = z.object({
  name: z.string({ error: "Un nom de produit est requis" }),
  quantity: z
    .number({ error: "Une quuantité est requise" })
    .min(1, "La quantité doit être d'au moins 1"),
});
export const stockIdSchema = z.object({
  id: z.coerce.number().int().min(1, ""),
});

export const updateQuantitySchema = z.object({
  quantity: z.number().int(),
});
