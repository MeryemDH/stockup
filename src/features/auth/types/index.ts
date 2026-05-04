
/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { User } from '@shared/types/user';

/* -------------------------------------------------------------------------- */
/*                                 Types                                      */
/* -------------------------------------------------------------------------- */

type ApiResponseSignIn = {
  data: {
    user: User;
    accessToken: string;
  };
};
type ApiBodyForgotPassword = {
  email: string;
};
type ApiResponseForgotPassword = {
  data: {
    email: string;
    emailIsSent: boolean;
  };
};

type ApiResponseResetPassword = {
  data: {
    passwordIsReset: boolean;
  };
};
export type {
  ApiResponseSignIn,
  ApiBodyForgotPassword,
  ApiResponseForgotPassword,
  ApiResponseResetPassword
};
