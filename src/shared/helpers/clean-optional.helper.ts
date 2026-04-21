/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { stripHtmlAll } from './strip-html-helper';


/* -------------------------------------------------------------------------- */
/*                                Helpers                                     */
/* -------------------------------------------------------------------------- */
/** Strips HTML, trims, returns undefined if empty */
export function cleanOptional(value: string): string | undefined {
  const cleaned = stripHtmlAll(value ?? '')?.trim();
  return cleaned || undefined;
}