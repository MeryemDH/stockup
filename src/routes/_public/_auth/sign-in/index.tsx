/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

// Lib dependencies
import { createFileRoute } from '@tanstack/react-router'

//zod
import { z } from 'zod'

/* -------------------------------------------------------------------------- */
/*                                     Route                                  */
/* -------------------------------------------------------------------------- */

const searchParamsSchema = z.object({
  callbackUrl: z.string().optional(),
})

export const Route = createFileRoute('/_public/_auth/sign-in/')({
  validateSearch: searchParamsSchema,
})
