import { z } from "zod";

export const taskSchema = z.object({
  title: z.string().min(1, "Title is required").max(100, "Max 100 characters"),
  description: z.string().max(500, "Max 500 characters").optional(),
  column: z.string(),
  priority: z.string(),
  tags: z.array(z.string()).max(5),
});
