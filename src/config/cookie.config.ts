/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { CookieOptions } from 'express';
import { REFRESH_TOKEN_TTL_MS } from 'src/utils/constants/security.constant';

/* -------------------------------------------------------------------------- */
/*                            Cookie Configuration                            */
/* -------------------------------------------------------------------------- */

const IS_PRODUCTION = process.env.NODE_ENV === 'production';

/**
 * Base options used when setting the refresh token cookie.
 * Includes httpOnly, secure, sameSite, and path.
 */
const REFRESH_TOKEN_COOKIE_BASE: CookieOptions = {
  httpOnly: true,
  secure: IS_PRODUCTION,
  sameSite: 'strict',
  path: '/',
};

/**
 * Options used when setting the refresh token cookie.
 * Includes maxAge to define the cookie lifetime.
 */

export const REFRESH_TOKEN_COOKIE_SET_OPTIONS: CookieOptions = {
  ...REFRESH_TOKEN_COOKIE_BASE,
  maxAge: REFRESH_TOKEN_TTL_MS,
};

/**
 * Options used when clearing the refresh token cookie.
 * Must match the base options exactly — no maxAge/expires.
 */
export const REFRESH_TOKEN_COOKIE_CLEAR_OPTIONS: CookieOptions =
  REFRESH_TOKEN_COOKIE_BASE;
