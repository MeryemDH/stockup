/* -------------------------------------------------------------------------- */
/*                                Helper                                      */
/* -------------------------------------------------------------------------- */
export function formatCurrency(amount: number, locale = 'fr-FR'): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'TND'
  }).format(amount);
}
