/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useTranslation } from 'react-i18next';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter
} from './alert-dialog';
import { Button } from './button';
import { User } from '@shared/types/user';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */
type UserDeactivateModalProps = {
  open: boolean;
  onClose: () => void;
  onConfirm?: () => void;
  isLoading?: boolean;
  user: User | null;
};

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */
export function UserDeactivateModal({
  open,
  onClose,
  onConfirm,
  isLoading = false,
  user
}: UserDeactivateModalProps) {
  const { i18n } = useTranslation();
  if (!user) return null;

  const handleConfirm = () => {
    onConfirm?.();
  };
/** ******************************** RENDERING ******************************* */
  return (
    <AlertDialog open={open} onOpenChange={(o) => !o && onClose()}>
      <AlertDialogContent className="glass-card-solid max-w-110">
        <AlertDialogHeader className="items-center text-center">
          <AlertDialogTitle>
            {i18n.t('common.deactivate-account')}
          </AlertDialogTitle>
          <AlertDialogDescription>
            <span className="font-semibold text-(--foreground)">{user.username}</span>
            {i18n.t('common.deactivate-confirm')}{' '}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="sm:justify-center gap-2">
          <Button variant='outline' className='hover:bg-(--muted-foreground)/20' onClick={onClose} disabled={isLoading}>
            {i18n.t('common.cancel')}
          </Button>
          <Button
            className="bg-(--warning) hover:bg-(--warning)/90 text-(--warning-foreground)"
            onClick={handleConfirm}
            disabled={isLoading}
          >
            {isLoading ? i18n.t('common.loading') : i18n.t('common.desactiver')}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
