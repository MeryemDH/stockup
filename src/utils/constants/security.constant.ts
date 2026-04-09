/* -------------------------------------------------------------------------- */
/*                                 Security Constants                                */
/* -------------------------------------------------------------------------- */

//VALIDATE USER DUMMY HASH TO PREVENT TIMING ATTACKS ON USER ENUMERATION
const DUMMY_HASH =
  '$2b$12$dummyhashtopreventtimingattackonuserenumeration000000';

const REFRESH_TOKEN_DURATION_DAYS = 1;
const REFRESH_TOKEN_TTL_MS = REFRESH_TOKEN_DURATION_DAYS * 24 * 60 * 60 * 1000;

const JWT_REFRESH_EXPIRES_IN = `${REFRESH_TOKEN_DURATION_DAYS}d`;
const JWT_ACCESS_EXPIRES_IN = '60m';

const RESET_TOKEN_EXPIRY_MINUTES = 5;
const RESET_TOKEN_TTL_MS = RESET_TOKEN_EXPIRY_MINUTES * 60 * 1000;
const PIN_CODE_EXPIRY_MINUTES = 5;
const JWT_VERIFICATION_EXPIRES_IN = '5m';

export {
  REFRESH_TOKEN_TTL_MS,
  JWT_ACCESS_EXPIRES_IN,
  JWT_REFRESH_EXPIRES_IN,
  DUMMY_HASH,
  RESET_TOKEN_TTL_MS,
  RESET_TOKEN_EXPIRY_MINUTES,
  PIN_CODE_EXPIRY_MINUTES,
  JWT_VERIFICATION_EXPIRES_IN,
};
