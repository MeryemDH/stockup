/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { Trash2, Loader2, AlertTriangle } from 'lucide-react';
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
type BlockedByDependency ={
  count: number;
  label: string;
  hint?: string;
}

type DeleteModalProps = {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isDeleting?: boolean;
  title: string;
  description: string;
  itemName?: string;
  blockedBy?: BlockedByDependency;
  children?: React.ReactNode;
}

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
/*******************************RENDERING*********************************** */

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
          <AlertDialogDescription className="text-(--muted-foreground)">
            {renderDescription()}
          </AlertDialogDescription>
        </AlertDialogHeader>

        {/* Warning dependency */}
        {isBlocked && blockedBy && (
          <div className="flex items-center gap-2 mx-4 p-2.5 rounded-lg bg-(--destructive-subtle) border border-(--destructive) text-(--destructive) text-xs">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>
              {i18n.t('common.deleteBlocked', {
                count: blockedBy.count,
                label: blockedBy.label
              })}
              {blockedBy.hint && <> {blockedBy.hint}</>}
            </span>
          </div>
        )}

        {children}

        <AlertDialogFooter className="sm:justify-center gap-2">
          <Button variant="ghost" onClick={onClose}>
            {i18n.t('common.cancel')}
          </Button>
          <Button
            variant="destructive"
            onClick={onConfirm}
            disabled={isDeleting || isBlocked}
          >
            {isDeleting && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
            {i18n.t('common.delete')}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
