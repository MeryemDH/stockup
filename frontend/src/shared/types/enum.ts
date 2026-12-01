/* ------------------------------------------------------------------------ */
/*                                 Enums                                   */
/* ------------------------------------------------------------------------ */

//*******************************USER ************************************* */
enum UserAccountStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

enum UserRole {
  ADMIN = 'ADMIN',
  CUSTOMER = 'CUSTOMER'
}

export { UserAccountStatus, UserRole };
