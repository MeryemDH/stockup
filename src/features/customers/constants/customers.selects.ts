/* ************************************************************************** */
/*                                Customers Selects                           */
/* ************************************************************************** */
export const CUSTOMER_DETAILS_SELECT = {
  id: true,
  email: true,
  username: true,
  isVerified: true,
  accountStatus: true,
  createdAt: true,
  updatedAt: true,
  profile: {
    select: {
      id: true,
      phoneNumber: true,
      shopName: true,
      address: true,
      city: true,
      postalCode: true,
      mapsUrl: true,
      nationalIdImageUrl: true,
      legalDocumentUrl: true,
      userImageUrl: true,
      legalVerificationStatus: true,
      notificationChannel: true,
      createdAt: true,
      updatedAt: true,
    },
  },
  _count: {
    select: { orders: true },
  },
};
