/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useTranslation } from 'react-i18next';
import { Switch } from '@shared/components/ui';

/* -------------------------------------------------------------------------- */
/*                                  Types                                    */
/* -------------------------------------------------------------------------- */
type StatusToggleProps = {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  titleKey: string;
  hintKey: string;
  className?: string;
};
/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */
export function StatusToggle({
  checked,
  onCheckedChange,
  titleKey,
  hintKey,
  className
}: StatusToggleProps) {
  const { i18n } = useTranslation();

  return (
    <div
      className={`flex items-center justify-between gap-4 rounded-xl border border-(--border) bg-(--background) px-4 py-3 mt-2.5${
        className ? ` ${className}` : ''
      }`}
    >
      <div className="min-w-0">
        <p className="text-sm font-semibold text-(--foreground)">
          {i18n.t(titleKey)}
        </p>
        <p className="text-xs text-(--muted-foreground)">{i18n.t(hintKey)}</p>
      </div>
      <Switch checked={checked} onCheckedChange={onCheckedChange} />
    </div>
  );
}
