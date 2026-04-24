/* -------------------------------------------------------------------------- */
/*                                 Regex Constants                            */
/* -------------------------------------------------------------------------- */

const PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

const PHONE_NUMBER_REGEX = /^[+]?[0-9\s()-.]{7,20}$/;

const PIN_REGEX = /^\d{4}$/;

const POSTAL_CODE_REGEX = /^[0-9]{4}$/;

export { PASSWORD_REGEX, PHONE_NUMBER_REGEX, PIN_REGEX, POSTAL_CODE_REGEX };
