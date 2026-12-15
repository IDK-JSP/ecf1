import { z } from "zod";

export const createReservationSchema = z.object({
  name: z.string(),
  date_: z.string(),
  time_: z.string(),
});
