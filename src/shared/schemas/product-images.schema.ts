
/* -------------------------------------------------------------------------- */
/*                             Dependencies                                   */
/* -------------------------------------------------------------------------- */
import { z } from 'zod';


/* -------------------------------------------------------------------------- */
/*                                  Schemas                                   */
/* -------------------------------------------------------------------------- */
export const UploadedImageSchema = z.object({
  cloudinaryId: z.string().min(1),
  url: z.string().url(),
  order: z.number().int().min(0),
});

export type UploadedImageSchema = z.infer<typeof UploadedImageSchema>;