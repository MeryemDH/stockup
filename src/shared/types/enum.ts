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

export { UserAccountStatus, UserRole };
