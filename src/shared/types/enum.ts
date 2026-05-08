/* ------------------------------------------------------------------------ */
/*                                 Enums                                   */
/* ------------------------------------------------------------------------ */

//*******************************USER ************************************* */
enum UserAccountStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE'
}

enum UserRole {
  ADMIN = 'ADMIN',
  SUPPORT = 'SUPPORT',
  CUSTOMER = 'CUSTOMER'
}

enum UserLegalVerificationStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED'
}
//*******************************PRODUCT************************************* */

enum StockStatus {
  IN_STOCK = 'IN_STOCK',
  LOW_STOCK = 'LOW_STOCK',
  OUT_OF_STOCK = 'OUT_OF_STOCK'
}

//*******************************DISCOUNTS************************************* */

enum DiscountStatus {
  ACTIVE = 'ACTIVE',
  SCHEDULED = 'SCHEDULED',
  EXPIRED = 'EXPIRED',
}

enum DiscountType {
  PERCENTAGE = 'PERCENTAGE',
  AMOUNT = 'AMOUNT'
}

export {
  UserAccountStatus,
  UserRole,
  StockStatus,
  UserLegalVerificationStatus,
  DiscountStatus,
  DiscountType
};
