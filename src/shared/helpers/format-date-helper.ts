/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { format, parseISO, type Locale } from 'date-fns';
import { fr, enUS } from 'date-fns/locale';
import i18n from '@i18n/index';

const LOCALES: Record<string, Locale> = { fr, en: enUS };

export function formatDate(
  dateStr: string,
  pattern = 'dd MMM yyyy',
  lang = i18n.language
): string {
  const locale = LOCALES[lang] ?? enUS;
  return format(parseISO(dateStr), pattern, { locale });
}

export function formatDateTime(dateStr: string, lang = i18n.language): string {
  return formatDate(dateStr, 'dd MMM yyyy HH:mm', lang);
}

// Converts BigQuery event_date format "20260607" → "07 Jun 2026"
export function formatBigQueryDate(
  eventDate: string,
  pattern = 'dd MMM yyyy',
  lang = i18n.language
): string {
  const iso = `${eventDate.slice(0, 4)}-${eventDate.slice(4, 6)}-${eventDate.slice(6, 8)}`;
  return formatDate(iso, pattern, lang);
}
