/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { Trash2, Loader2, ShieldX, CircleAlert } from 'lucide-react';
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

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */
type BlockedByDependency = {
  count: number;
  label: string;
  hint?: string;
};

type Warning = {
  message: string;
};

export type DeleteModalProps = {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isDeleting?: boolean;
  title: string;
  description: string;
  itemName?: string;
  blockedBy?: BlockedByDependency;
  warning?: Warning;
  children?: React.ReactNode;
};

/* -------------------------------------------------------------------------- */
/*                                  Component                                 */
/* -------------------------------------------------------------------------- */
export function DeleteModal({
  open,
  onClose,
  onConfirm,
  isDeleting,
  title,
  description,
  itemName,
  blockedBy,
  warning,
  children
}: DeleteModalProps) {
  const { i18n } = useTranslation();
  const isBlocked = (blockedBy?.count ?? 0) > 0;

  const renderDescription = () => {
    if (!itemName || !description.includes('{name}')) return description;
    const [before, after = ''] = description.split('{name}');
    return (
      <>
        {before}
        <span className="font-semibold text-foreground">{itemName}</span>
        {after}
      </>
    );
  };

  /* -------------------------------- Render -------------------------------- */
  return (
    <AlertDialog open={open} onOpenChange={(o) => !o && onClose()}>
      <AlertDialogContent className="glass-card-solid max-w-110">
        <AlertDialogHeader className="items-center text-center">
          <div className="h-12 w-12 rounded-full flex items-center justify-center mb-2 bg-(--destructive-subtle)">
            <Trash2 className="h-6 w-6 text-(--destructive)" />
          </div>
          <AlertDialogTitle className="text-(--foreground)">
            {title}
          </AlertDialogTitle>
          <AlertDialogDescription className="text-(--muted-foreground) items-center text-center justify-center">
            {renderDescription()}
          </AlertDialogDescription>
        </AlertDialogHeader>

        {/* Blocked by dependency */}
        {isBlocked && blockedBy && (
          <div className="flex justify-center items-center gap-2 mx-4 p-2.5 rounded-lg bg-(--destructive-subtle) border border-(--destructive) text-(--destructive) text-xs">
            <ShieldX className="h-4 w-4 shrink-0" />
            <span>
              {i18n.t('common.deleteBlocked', {
                count: blockedBy.count,
                label: blockedBy.label
              })}
              {blockedBy.hint && <> {blockedBy.hint}</>}
            </span>
          </div>
        )}

        {/* Generic warning */}
        {warning && (
          <div className="flex justify-center items-center gap-2 mx-4 p-2.5 rounded-lg bg-(--warning)/10 border border-(--warning)/20 text-(--warning) text-xs">
            <CircleAlert className="h-4 w-4 shrink-0" />
            {warning.message}
          </div>
        )}

        {children}

        <AlertDialogFooter className="sm:justify-center gap-2">
          <Button  className='hover:bg-(--muted-foreground)/20' onClick={onClose}>
            {i18n.t('common.cancel')}
          </Button>
          <Button
            variant="destructive"
            onClick={onConfirm}
            disabled={isDeleting || isBlocked}
            className="hover:bg-(--destructive-subtle) "
          >
            {isDeleting && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
            {i18n.t('common.delete')}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
