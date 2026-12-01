/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import { CookieOptions } from 'express';
import { AUTH_ROUTE } from 'src/utils/constants/routes/auth.constant';
import { REFRESH_TOKEN_TTL_MS } from 'src/utils/constants/security.constant';

/* -------------------------------------------------------------------------- */
/*                            Cookie Configuration                            */
/* -------------------------------------------------------------------------- */

const IS_PRODUCTION = process.env.NODE_ENV === 'production';

/**
 * Cookie options for the refresh token.
 *
 * - `httpOnly`  – Prevents client-side JS from accessing the cookie.
 * - `secure`    – Transmitted over HTTPS only (enforced in production).
 * - `sameSite`  – Mitigates CSRF by restricting cross-site requests.
 * - `path`      – Scoped to `/auth` to limit exposure surface.
 * Base options shared between set and clear.
 * Must be identical for clearCookie to target the right cookie.
 */
const REFRESH_TOKEN_COOKIE_BASE: CookieOptions = {
  httpOnly: true,
  secure: IS_PRODUCTION,
  //sameSite: 'lax',
  sameSite: 'strict',
  path: AUTH_ROUTE.BASE,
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
