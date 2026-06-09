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
  NOT_SUBMITTED = 'NOT_SUBMITTED',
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

enum SaleUnit {
  PIECE = 'PIECE',
  BOX = 'BOX'
}

//*******************************DISCOUNTS************************************* */

enum DiscountStatus {
  ACTIVE = 'ACTIVE',
  SCHEDULED = 'SCHEDULED',
  EXPIRED = 'EXPIRED'
}

enum DiscountType {
  PERCENTAGE = 'PERCENTAGE',
  AMOUNT = 'AMOUNT'
}

//*******************************ORDERS************************************* */

enum OrderStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  SHIPPED = 'SHIPPED',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED',
  REFUNDED = 'REFUNDED'
}



enum CustomNotificationStatus {
  SCHEDULED = 'SCHEDULED',
  SENT = 'SENT',
  FAILED = 'FAILED'
}

export {
  UserAccountStatus,
  UserRole,
  StockStatus,
  SaleUnit,
  UserLegalVerificationStatus,
  DiscountStatus,
  DiscountType,
  OrderStatus,
  CustomNotificationStatus
};
