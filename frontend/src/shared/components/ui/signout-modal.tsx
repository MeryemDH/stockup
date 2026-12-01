/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useTranslation } from 'react-i18next';
import { Power } from 'lucide-react';
import { Button } from '@shared/components/ui/button';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter
} from '@shared/components/ui/alert-dialog';
import { router } from '@shared/provider/RouterProvider';
import { useStore } from '@shared/store';

/* -------------------------------------------------------------------------- */
/*                                Types                                      */
/* -------------------------------------------------------------------------- */

type LogoutConfirmModalProps = {
  open: boolean;
  onClose: () => void;
};

/* -------------------------------------------------------------------------- */
/*                                component                                  */
/* -------------------------------------------------------------------------- */
function LogoutConfirmModal({ open, onClose }: LogoutConfirmModalProps) {
  const { i18n } = useTranslation();
  const { signOut } = useStore();

  /* ******************************** CALLBACKS ******************************* */
  const handleSignOut = async () => {
    onClose();
    await signOut();
    return router.navigate({ to: '/sign-in' });
  };

  /* ******************************** RENDERING ******************************* */
  return (
    <AlertDialog open={open} onOpenChange={(o) => !o && onClose()}>
      <AlertDialogContent className="glass-card-solid max-w-100">
        <AlertDialogHeader className="items-center text-center">
          <div
            className="h-12 w-12 rounded-full flex items-center justify-center mb-2 bg-[rgba(239,68,68,0.3)]"
          >
            <Power className="h-6 w-6 text-[#F87171]"/>
          </div>
          <AlertDialogTitle className="text-foreground">
            {i18n.t('logout.title')}
          </AlertDialogTitle>
          <AlertDialogDescription className="text-gray-400">
            {i18n.t('logout.confirm')}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="sm:justify-center gap-2">
          <Button variant="outline" className='hover:bg-(--muted-foreground)/20' onClick={onClose}>
            {i18n.t('common.cancel')}
          </Button>
          <Button
            onClick={handleSignOut}
            className="text-white bg-[rgba(239,68,68,1)] hover:bg-red-600"
          
          >
            {i18n.t('logout.button')}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
export default LogoutConfirmModal;
