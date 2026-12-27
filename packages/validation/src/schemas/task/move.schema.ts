import { z } from "zod";

export const MoveTaskSchema = z.object({
  columnUUID: z.string().uuid(),
  taskUUID: z.string().uuid(),
  order: z.number().int().min(0),
  sourceColId: z.string().uuid(),
  destColId: z.string().uuid(),
});

export type MoveTaskInput = z.infer<typeof MoveTaskSchema>;
