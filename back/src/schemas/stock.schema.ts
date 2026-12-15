import { z } from "zod";

export const createStockSchema = z.object({
  name: z.string(),
  quantity: z.number().min(1),
});
