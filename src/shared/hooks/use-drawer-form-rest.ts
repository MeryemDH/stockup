import { useEffect, useRef } from 'react';
import type { UseFormReturn, FieldValues } from 'react-hook-form';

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
