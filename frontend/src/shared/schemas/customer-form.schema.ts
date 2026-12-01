/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { UserAccountStatus, UserLegalVerificationStatus } from '@shared/types/enum';
import { z } from 'zod';

/* -------------------------------------------------------------------------- */
/*                                   Schemas                                  */
/* -------------------------------------------------------------------------- */
export const customerSchema = z.object({
  username: z.string().min(3).max(50),
  phone: z.string().min(8).max(20),
  accountStatus: z
    .enum([UserAccountStatus.ACTIVE, UserAccountStatus.INACTIVE])
    .optional(),
  isVerified: z.boolean(),
  profile: z.object({
    shopName: z.string().max(100).optional().or(z.literal('')),
    city: z.string().max(60).optional().or(z.literal('')),
    address: z.string().max(200).optional().or(z.literal('')),
    postalCode: z.string().max(10).optional().or(z.literal('')),
    mapsUrl: z.string().url().optional().or(z.literal('')),
    nationalIdImageUrl: z.string().url().optional().or(z.literal('')),
    legalDocumentUrl: z.string().url().optional().or(z.literal('')),
    legalVerificationStatus: z
      .enum([
        UserLegalVerificationStatus.NOT_SUBMITTED,
        UserLegalVerificationStatus.PENDING,
        UserLegalVerificationStatus.APPROVED,
        UserLegalVerificationStatus.REJECTED
      ])
      .optional()
  })
});

export type CustomerFormValues = z.infer<typeof customerSchema>;
