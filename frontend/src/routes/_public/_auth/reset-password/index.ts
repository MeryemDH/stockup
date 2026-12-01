/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

// Lib dependencies
import NotFound from '@shared/components/not-found'
import { createFileRoute } from '@tanstack/react-router'
import { z } from 'zod'

/* -------------------------------------------------------------------------- */
/*                            Search Params Schema                            */
/* -------------------------------------------------------------------------- */

const resetPasswordSearchSchema = z.object({
  resetPasswordToken: z.string(),
})

export type ResetPasswordSearch = z.infer<typeof resetPasswordSearchSchema>

/* -------------------------------------------------------------------------- */
/*                                  Route                                     */
/* -------------------------------------------------------------------------- */
export const Route = createFileRoute('/_public/_auth/reset-password/')({
  validateSearch: (search) => resetPasswordSearchSchema.parse(search),
  notFoundComponent: NotFound,
})
