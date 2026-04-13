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

//*******************************PRODUCT************************************* */

enum StockStatus {
  IN_STOCK = "IN_STOCK",
  LOW_STOCK = "LOW_STOCK",
  OUT_OF_STOCK = "OUT_OF_STOCK",
}

export { UserAccountStatus, UserRole, StockStatus };
