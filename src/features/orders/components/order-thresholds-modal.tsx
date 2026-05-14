/* -------------------------------------------------------------------------- */
/*                               Dependencies                                 */
/* -------------------------------------------------------------------------- */
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Settings2, Save } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from '@shared/components/ui/dialog';
import { Button } from '@shared/components/ui/button';
import { Input } from '@shared/components/ui/input';
import { useGetSettings } from '@features/settings/api/get-settings';
import { useUpdateSettingsMutation } from '@features/settings/api/update-settings';
import { showSuccessNotification } from '@shared/helpers/show-notification.helper';

/* -------------------------------------------------------------------------- */
/*                                  Types                                     */
/* -------------------------------------------------------------------------- */

type OrderThresholdsModalProps = {
  open: boolean;
  onClose: () => void;
};

/* -------------------------------------------------------------------------- */
/*                                Component                                   */
/* -------------------------------------------------------------------------- */

export function OrderThresholdsModal({
  open,
  onClose
}: OrderThresholdsModalProps) {
  const { i18n } = useTranslation();
  const { data } = useGetSettings();
  const settings = data?.data;

  const [minAmount, setMinAmount] = useState<string>('');

  /******************************* HOOKS ******************************* */
  const { mutate: save, isPending } = useUpdateSettingsMutation({
    mutationConfig: {
      onSuccess: () => {
        showSuccessNotification(i18n.t('orders.thresholds.saved'));
        onClose();
      }
    }
  });

  useEffect(() => {
    if (settings) {
      setMinAmount(settings.minOrderAmount?.toString() ?? '');
    }
  }, [settings]);

  const isDirty = minAmount !== (settings?.minOrderAmount?.toString() ?? '');

  /******************************* HANDLERS ******************************* */
  const handleSave = () => {
    const parsed = minAmount === '' ? null : parseFloat(minAmount);
    save({ minOrderAmount: parsed });
  };

  /********************************* RENDERING ******************************* */
  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="glass-card-solid max-w-md">
        <DialogHeader>
          <div className="flex items-center gap-2.5 mb-1">
            <div className="h-9 w-9 rounded-full bg-(--primary)/15 flex items-center justify-center shrink-0">
              <Settings2 className="h-4 w-4 text-(--primary)" />
            </div>
            <div>
              <DialogTitle className="text-base font-bold leading-tight">
                {i18n.t('orders.thresholds.setting')}
              </DialogTitle>
              <DialogDescription className="text-xs mt-0.5">
                {i18n.t('orders.thresholds.subtitle')}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="py-2">
          <label className="text-sm font-medium text-(--foreground) mb-2 block">
            {i18n.t('orders.thresholds.minOrderAmount')}
          </label>
          <div className="flex items-center gap-2">
            <Input
              type="number"
              min={0}
              step={1}
              value={minAmount}
              onChange={(e) => setMinAmount(e.target.value)}
              placeholder="—"
            />
            <span className="gradient-primary h-9 inline-flex items-center text-(--primary-foreground) px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0">
              TND
            </span>
          </div>
          <p className="text-xs text-(--muted-foreground) mt-2">
            {i18n.t('orders.thresholds.hint')}
          </p>
        </div>

        <DialogFooter className="gap-2">
          <Button
            variant="outline"
            className="rounded-full hover:bg-(--muted-foreground)/20"
            onClick={onClose}
            disabled={isPending}
          >
            {i18n.t('common.cancel')}
          </Button>
          <Button
            onClick={handleSave}
            disabled={!isDirty || isPending}
            className="gradient-primary rounded-full text-white shadow-amber"
          >
            <Save className="h-3.5 w-3.5 mr-1.5" />
            {i18n.t('common.save')}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
