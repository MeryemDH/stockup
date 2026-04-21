/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useTranslation } from 'react-i18next';
import { useForm, UseFormReturn } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Shield, Headphones, Lock } from 'lucide-react';
import { FormDrawer, Input, PasswordInput } from '@shared/components/ui';
import { cn } from '@lib/utils';
import { FormFieldWrapper } from '@shared/components/ui/form-field-wrapper';
import { PasswordStrengthBar } from '@shared/components/ui/password-strength-bar';
import { AdminUserNode } from '../types';
import { UserAccountStatus, UserRole } from '@shared/types/enum';
import {
  createUserSchema,
  editUserSchema,
  type CreateUserFormValues,
  type EditUserFormValues
} from '@shared/schemas/internal-user-form.schema';
import { useCreateInternalUser } from '../api/create-internal-users';
import { useUpdateInternalUser } from '../api/update-internal-users';
import { showSuccessNotification } from '@shared/helpers/show-notification.helper';
import { useDrawerFormReset } from '@shared/hooks/use-drawer-form-reset';
import { useStore } from '@shared/store';
import {
  USER_CREATE_DEFAULTS,
  USER_EDIT_DEFAULTS,
  buildUserEditDefaults
} from '@shared/helpers/user-drawer.helper';
import { StatusToggle } from '@shared/components/ui/status-toggle';

/* -------------------------------------------------------------------------- */
/*                                Constants                                   */
/* -------------------------------------------------------------------------- */
const ROLE_OPTIONS = [
  {
    value: 'ADMIN' as UserRole.ADMIN,
    icon: Shield,
    labelKey: 'users.roleOptions.admin',
    descKey: 'users.roleOptions.adminDescription'
  },
  {
    value: 'SUPPORT' as UserRole.SUPPORT,
    icon: Headphones,
    labelKey: 'users.roleOptions.support',
    descKey: 'users.roleOptions.supportDescription'
  }
] as const;

const READONLY_CN =
  'pr-8 h-10 text-sm border-(--border) border rounded-xl bg-(--accent)';
const DEFAULT_CN =
  'h-10 text-sm border-(--border) border rounded-xl bg-(--background)';

const PROFILE_FIELDS = [
  {
    field: 'username' as const,
    labelKey: 'users.username',
    placeholderKey: 'profile.usernamePlaceholder'
  },
  {
    field: 'email' as const,
    labelKey: 'users.email',
    placeholderKey: 'profile.emailPlaceholder'
  }
] as const;

/* -------------------------------------------------------------------------- */
/*                                Types                                       */
/* -------------------------------------------------------------------------- */
type UserDrawerProps = {
  user?: AdminUserNode | null;
};

/* -------------------------------------------------------------------------- */
/*                            Sub-components                                  */
/* -------------------------------------------------------------------------- */
function RoleSelector({
  value,
  onChange
}: {
  value: string;
  onChange: (v: UserRole.ADMIN | UserRole.SUPPORT) => void;
}) {
  const { i18n } = useTranslation();

  return (
    <div className="grid grid-cols-2 gap-3">
      {ROLE_OPTIONS.map(
        ({ value: roleValue, icon: Icon, labelKey, descKey }) => {
          const isActive = value === roleValue;
          return (
            <button
              key={roleValue}
              type="button"
              onClick={() => onChange(roleValue)}
              className={cn(
                'flex flex-col items-center gap-2 p-4 rounded-xl border text-center transition-all',
                isActive
                  ? 'border-(--primary)/50'
                  : 'border-(--border) hover:border-(--border)/80'
              )}
              style={
                isActive
                  ? {
                      background: 'var(--badge-active-bg)',
                      boxShadow: '0 0 12px rgba(var(--primary-rgb), 0.15)'
                    }
                  : {}
              }
            >
              <Icon
                className={cn(
                  'h-6 w-6',
                  isActive ? 'text-(--primary)' : 'text-(--muted-foreground)'
                )}
              />
              <p className="text-sm font-medium text-(--foreground)">
                {i18n.t(labelKey)}
              </p>
              <p className="text-[11px] text-(--muted-foreground)">
                {i18n.t(descKey)}
              </p>
            </button>
          );
        }
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                Component                                   */
/* -------------------------------------------------------------------------- */
export function UserDrawer({ user }: UserDrawerProps) {
  const { i18n } = useTranslation();
  const { drawer, closeDrawer } = useStore();

  const open =
    drawer === 'userDrawer-new' ||
    (!!drawer && drawer.startsWith('userDrawer-'));
  const isEdit = !!user;

  /* ----------------------------- Mutations --------------------------------- */
  const { mutate: createUser, isPending: isCreating } = useCreateInternalUser({
    mutationConfig: {
      onSuccess: () => {
        showSuccessNotification(i18n.t('forms.success.created'));
        closeDrawer();
      }
    }
  });

  const { mutate: updateUser, isPending: isUpdating } = useUpdateInternalUser({
    mutationConfig: {
      onSuccess: () => {
        showSuccessNotification(i18n.t('forms.success.updated'));
        closeDrawer();
      }
    }
  });

  /* -------------------------------- Forms ---------------------------------- */
  const createForm = useForm<CreateUserFormValues>({
    resolver: zodResolver(createUserSchema()),
    defaultValues: USER_CREATE_DEFAULTS,
    mode: 'onChange'
  });

  const editForm = useForm<EditUserFormValues>({
    resolver: zodResolver(editUserSchema()),
    defaultValues: USER_EDIT_DEFAULTS,
    mode: 'onChange'
  });

  useDrawerFormReset({
    open,
    form: createForm,
    defaultValues: USER_CREATE_DEFAULTS,
    editValues: null,
    resetKey: null
  });

  useDrawerFormReset({
    open,
    form: editForm,
    defaultValues: USER_EDIT_DEFAULTS,
    editValues: user ? buildUserEditDefaults(user) : null,
    resetKey: user?.id ?? null
  });

  // Form actif selon le mode — cast intersection pour les champs communs (role, username, email)
  const activeForm = (isEdit ? editForm : createForm) as UseFormReturn<
    CreateUserFormValues & EditUserFormValues
  >;

  const {
    register,
    formState: { errors, isDirty, isSubmitting },
    watch,
    setValue
  } = activeForm;

  /* ----------------------------- Handlers ---------------------------------- */
  const handleCreate = (data: CreateUserFormValues) => {
    createUser({
      body: {
        email: data.email,
        password: data.password,
        role: data.role === UserRole.ADMIN ? UserRole.ADMIN : UserRole.SUPPORT,
        username: data.username
      }
    });
  };

  const handleEdit = (data: EditUserFormValues) => {
    updateUser({
      params: { userId: user!.id },
      body: {
        role: data.role === UserRole.ADMIN ? UserRole.ADMIN : UserRole.SUPPORT,
        accountStatus:
          data.accountStatus === UserAccountStatus.ACTIVE
            ? UserAccountStatus.ACTIVE
            : UserAccountStatus.INACTIVE
      }
    });
  };

  const onSubmit = isEdit
    ? editForm.handleSubmit(handleEdit)
    : createForm.handleSubmit(handleCreate);

  const isSaving = isSubmitting || (isEdit ? isUpdating : isCreating);

  const { password = '', confirmPassword = '' } = isEdit
    ? {}
    : createForm.watch();

  const { accountStatus } = isEdit
    ? editForm.watch()
    : ({} as Partial<EditUserFormValues>);

  const createErrors = createForm.formState.errors;

  /* -------------------------------- Render --------------------------------- */
  return (
    <FormDrawer
      open={open}
      onClose={closeDrawer}
      title={i18n.t(isEdit ? 'common.edit' : 'users.createUser')}
      width="lg"
      isSubmitting={isSaving}
      isDirty={isEdit ? isDirty : undefined}
      onSubmit={onSubmit}
      submitLabel={i18n.t(isEdit ? 'common.save' : 'users.createUser')}
    >
      {/* ── Role ── */}
      <p className="text-[10px] font-semibold uppercase tracking-[1px] text-(--muted-foreground) mb-3">
        {i18n.t('users.role')}
      </p>
      <RoleSelector
        value={watch('role')}
        onChange={(v) => setValue('role', v, { shouldDirty: true })}
      />

      {/* ── Profile info ── */}
      <p className="text-[10px] font-semibold uppercase tracking-[1px] text-(--muted-foreground) mb-3 mt-6">
        {i18n.t('users.profileInfo')}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {PROFILE_FIELDS.map(({ field, labelKey, placeholderKey }) => (
          <FormFieldWrapper
            key={field}
            label={i18n.t(labelKey)}
            required
            error={errors[field]?.message}
          >
            <div className="relative">
              <Input
                {...register(field)}
                readOnly={isEdit}
                className={isEdit ? READONLY_CN : DEFAULT_CN}
                autoComplete="off"
                placeholder={i18n.t(placeholderKey)}
              />
              {isEdit && (
                <Lock className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-(--muted-foreground)" />
              )}
            </div>
          </FormFieldWrapper>
        ))}
      </div>

      {/* ── Password fields (create only) ── */}
      {!isEdit && (
        <div className="space-y-4 mt-4">
          <FormFieldWrapper
            label={i18n.t('auth.signIn.form.password')}
            required
            error={createErrors.password?.message}
          >
            <PasswordInput
              value={password}
              onChange={(val) =>
                createForm.setValue('password', val, {
                  shouldValidate: true,
                  shouldDirty: true
                })
              }
              onConfirmSync={(val) =>
                createForm.setValue('confirmPassword', val, {
                  shouldValidate: true
                })
              }
              showGenerate
              autoComplete="new-password"
            />
            <PasswordStrengthBar password={password} />
          </FormFieldWrapper>

          <FormFieldWrapper
            label={i18n.t('profile.confirmPassword')}
            required
            error={createErrors.confirmPassword?.message}
          >
            <PasswordInput
              value={confirmPassword}
              onChange={(val) =>
                createForm.setValue('confirmPassword', val, {
                  shouldValidate: true,
                  shouldDirty: true
                })
              }
              placeholder={i18n.t('password.confirmPlaceholder')}
              autoComplete="new-password"
            />
          </FormFieldWrapper>
        </div>
      )}

      {/* ── Status toggle (edit only) ── */}
      {isEdit && (
        <StatusToggle
          checked={accountStatus === UserAccountStatus.ACTIVE}
          onCheckedChange={(val) =>
            editForm.setValue(
              'accountStatus',
              val ? UserAccountStatus.ACTIVE : UserAccountStatus.INACTIVE,
              { shouldDirty: true }
            )
          }
          titleKey="common.statusTitle"
          hintKey={
            accountStatus === UserAccountStatus.ACTIVE
              ? 'common.statusHint'
              : 'common.statusHint'
          }
        />
      )}
    </FormDrawer>
  );
}
