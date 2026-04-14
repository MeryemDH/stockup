/* -------------------------------------------------------------------------- */
/*                             Dependencies                                   */
/* -------------------------------------------------------------------------- */
import { useEffect, useRef } from 'react';
import type { UseFormReturn, FieldValues } from 'react-hook-form';

/* -------------------------------------------------------------------------- */
/*                                 Types                                     */
/* -------------------------------------------------------------------------- */
type UseDrawerFormResetProps<T extends FieldValues> = {
  open: boolean;
  form: UseFormReturn<T>;
  defaultValues: T;
  editValues?: T | null;
  /**
   * Optional key that changes when the edited entity changes (e.g. categoryId).
   * This avoids resetting the form on every render when editValues is rebuilt.
   */
  resetKey?: string | number | null;
};

/* -------------------------------------------------------------------------- */
/*                                 custom hook                                */
/* -------------------------------------------------------------------------- */

/**
 * A custom hook that resets a form when the drawer is closed.
 * @param open - boolean indicating whether the drawer is open.
 * @param form - the form to reset.
 * @param defaultValues - the default values of the form.
 * @param editValues - the edited values of the form.
 * @param resetKey - optional key that changes when the edited entity changes (e.g. categoryId).
 * This avoids resetting the form on every render when editValues is rebuilt.
 * @returns a cleanup function that resets the form when the drawer is closed.
 */
export function useDrawerFormReset<T extends FieldValues>({
  open,
  form,
  defaultValues,
  editValues,
  resetKey
}: UseDrawerFormResetProps<T>) {
  const defaultValuesRef = useRef(defaultValues);
  const editValuesRef = useRef(editValues);

  useEffect(() => {
    defaultValuesRef.current = defaultValues;
  }, [defaultValues]);

  useEffect(() => {
    editValuesRef.current = editValues;
  }, [editValues]);

  useEffect(() => {
    if (!open) {
      const timer = setTimeout(
        () => form.reset(defaultValuesRef.current),
        300
      );
      return () => clearTimeout(timer);
    }

    form.reset(editValuesRef.current ?? defaultValuesRef.current);
  }, [open, resetKey, form]);
}
