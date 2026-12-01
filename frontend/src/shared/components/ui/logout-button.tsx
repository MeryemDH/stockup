/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useTranslation } from 'react-i18next';
import { LogOut} from 'lucide-react';
import { Button } from '@shared/components/ui/button';
import LogoutConfirmModal  from './signout-modal';
import { useStore } from '@shared/store';
import { useCallback } from 'react';


/* -------------------------------------------------------------------------- */
/*                                component                                  */
/* -------------------------------------------------------------------------- */

 function LogoutButton({ collapsed }: { collapsed?: boolean }) {
  const { i18n } = useTranslation();
  const { openModal, closeModal, isModalOpen } = useStore();

  

 /*********************************** CALLBACKS *********************************/

  const handleSignOut = useCallback(
    () => openModal('signOut'),
    [openModal]
  );

/* ******************************** RENDERING ******************************* */
  return (
    <>
      <Button
        size={collapsed ? 'icon' : 'sm'}
        onClick={handleSignOut}
        className={`w-full justify-start ${collapsed ? 'justify-center' : ''} hover:bg-red-950/50 !hover:text-[#0A0D1A] h-10 rounded-xl text-[#F87171]`}
      >
        <LogOut className="h-4 w-4 shrink-0" />
        {!collapsed && <span className="ml-2">{i18n.t('logout.button')}</span>}
      </Button>
      <LogoutConfirmModal  open={isModalOpen('signOut')} onClose={closeModal} />
    </>
  );
}
export default LogoutButton;