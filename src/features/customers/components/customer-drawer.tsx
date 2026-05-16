/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslation } from 'react-i18next';
import { ExternalLink, ShieldCheck, ShieldAlert } from 'lucide-react';
import { Input } from '@shared/components/ui/input';
import {
  customerSchema,
  type CustomerFormValues
} from '@shared/schemas/customer-form.schema';
import { CustomerNode } from '../types';
import { UserAccountStatus } from '@shared/types/enum';
import { FormDrawer } from '@shared/components/ui/form-drawer';
import { Avatar, AvatarFallback } from '@shared/components/ui/avatar';
import { FormFieldWrapper } from '@shared/components/ui/form-field-wrapper';
import { useStore } from '@shared/store';

/* -------------------------------------------------------------------------- */
/*                                 Types                                      */
/* -------------------------------------------------------------------------- */
type CustomerDrawerProps = {
  customer: CustomerNode | null;
};

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */
export function CustomerDrawer({ customer }: CustomerDrawerProps) {
  const { i18n } = useTranslation();
  const { drawer, closeDrawer } = useStore();
  const open = !!drawer && drawer.startsWith('customerDrawer-');
  const initials = (customer?.username ?? '??').slice(0, 2).toUpperCase();

  /* ----------------------------- Form -------------------------------- */
  const {
    register,
    handleSubmit,
    formState: { errors, isDirty, isSubmitting },
    reset,
    watch,
    setValue
  } = useForm<CustomerFormValues>({
    resolver: zodResolver(customerSchema),
    defaultValues: {
      username: '',
      phone: '',
      accountStatus: UserAccountStatus.ACTIVE,
      isVerified: false,
      profile: {
        shopName: '',
        city: '',
        address: '',
        postalCode: '',
        mapsUrl: ''
      }
    }
  });

  const watchMapsUrl = watch('profile.mapsUrl');
  const watchIsVerified = watch('isVerified');
  const watchAccountStatus = watch('accountStatus');
  /* ----------------------------- Hooks -------------------------------- */
  useEffect(() => {
    if (!open) {
      setTimeout(() => reset(), 300);
      return;
    }
    if (customer)
      reset({
        username: customer.username ?? '',
        phone: customer.profile?.phoneNumber ?? '',
        accountStatus: customer.accountStatus ?? UserAccountStatus.ACTIVE,
        isVerified: customer.isVerified ?? false,
        profile: {
          shopName: customer.profile?.shopName ?? '',
          city: customer.profile?.city ?? '',
          address: customer.profile?.address ?? '',
          postalCode: customer.profile?.postalCode ?? '',
          mapsUrl: customer.profile?.mapsUrl ?? ''
        }
      });
  }, [open, customer, reset]);

  const onSubmit = async () => {};
/* ******************************** RENDERING ******************************* */
  return (
    <FormDrawer
      open={open}
      onClose={closeDrawer}
      title={i18n.t('common.edit')}
      width="md"
      isSubmitting={isSubmitting}
      isDirty={isDirty}
      onSubmit={handleSubmit(onSubmit)}
    >
      {customer && (
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border">
          <Avatar className="h-10 w-10">
            <AvatarFallback className="gradient-primary text-xs font-bold --primary-foreground">
              {initials}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-medium text-(--foreground)">
              @{customer.username ?? customer.id}
            </p>
            <p className="text-xs text-(--muted-foreground)">
              {customer.profile?.phoneNumber}
            </p>
          </div>
        </div>
      )}

      <p className="text-[10px] font-semibold uppercase tracking-[1px] text-(--muted-foreground) mb-3">
        {i18n.t('customers.account') ?? 'Compte'}
      </p>
      <div className="grid grid-cols-2 gap-4">
        <FormFieldWrapper
          label={i18n.t('customers.username')}
          required
          error={errors.username?.message}
        >
          <Input {...register('username')} placeholder="ex: marie_d" />
        </FormFieldWrapper>
        <FormFieldWrapper
          label={i18n.t('customers.phone')}
          required
          error={errors.phone?.message}
        >
          <Input {...register('phone')} placeholder="+216 55 123 456" />
        </FormFieldWrapper>
      </div>

      <p className="text-[10px] font-semibold uppercase tracking-[1px] text-(--muted-foreground) mb-3 mt-6">
        {i18n.t('customers.shop') ?? 'Boutique'}
      </p>
      <div className="space-y-4">
        <FormFieldWrapper
          label={i18n.t('customers.shopName')}
          error={errors.profile?.shopName?.message}
        >
          <Input
            {...register('profile.shopName')}
            placeholder="Boutique Marie"
          />
        </FormFieldWrapper>
        <FormFieldWrapper
          label={i18n.t('customers.address')}
          error={errors.profile?.address?.message}
        >
          <Input
            {...register('profile.address')}
            placeholder="12 Rue de la Paix"
          />
        </FormFieldWrapper>
        <div className="grid grid-cols-2 gap-4">
          <FormFieldWrapper
            label={i18n.t('customers.city')}
            error={errors.profile?.city?.message}
          >
            <Input {...register('profile.city')} placeholder="Paris" />
          </FormFieldWrapper>
          <FormFieldWrapper
            label={i18n.t('customers.postalCode')}
            error={errors.profile?.postalCode?.message}
          >
            <Input {...register('profile.postalCode')} placeholder="75002" />
          </FormFieldWrapper>
        </div>
        <FormFieldWrapper
          label={i18n.t('customers.mapsUrl')}
          error={errors.profile?.mapsUrl?.message}
        >
          <div className="flex gap-2">
            <Input
              {...register('profile.mapsUrl')}
              placeholder="https://maps.google.com/..."
              className="flex-1"
            />
            {watchMapsUrl && (
              <a
                href={watchMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 px-3 text-xs font-semibold rounded-xl transition-colors bg-(--accent) border border-(--border) text-(--foreground)"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                {i18n.t('customers.openMap')}
              </a>
            )}
          </div>
        </FormFieldWrapper>
      </div>

      <p className="text-[10px] font-semibold uppercase tracking-[1px] text-(--muted-foreground) mb-3 mt-6">
        {i18n.t('common.status')}
      </p>
      <div className="space-y-3">
        <label className="flex items-center justify-between p-3 rounded-md cursor-pointer bg-(--muted) border border-border">
          <div className="flex items-center gap-2.5">
            {watchIsVerified ? (
              <ShieldCheck
                className="h-4 w-4"
                style={{ color: 'var(--primary)' }}
              />
            ) : (
              <ShieldAlert
                className="h-4 w-4"
                style={{ color: 'var(--destructive)' }}
              />
            )}
            <div>
              <p className="text-[13px] font-semibold text-(--foreground)">
                {watchIsVerified
                  ? i18n.t('customers.accountVerified')
                  : i18n.t('customers.accountUnverified')}
              </p>
              <p className="text-[11px] text-(--muted-foreground)">
                {i18n.t('customers.verificationDesc')}
              </p>
            </div>
          </div>
          <Input
            type="checkbox"
            checked={watchIsVerified}
            onChange={(e) =>
              setValue('isVerified', e.target.checked, { shouldDirty: true })
            }
            style={{
              cursor: 'pointer',
              accentColor: 'var(--primary)',
              width: 16,
              height: 16
            }}
          />
        </label>

        <label className="flex items-center justify-between p-3 rounded-md cursor-pointer bg-(--muted) border border-border">
          <div>
            <p className="text-[13px] font-semibold text-(--foreground)">
              {i18n.t('customers.activeStatus')}
            </p>
            <p className="text-[11px] text-(--muted-foreground)">
              {watchAccountStatus === UserAccountStatus.ACTIVE
                ? i18n.t('customers.activeDesc')
                : i18n.t('customers.inactiveDesc')}
            </p>
          </div>
          <Input
            type="checkbox"
            readOnly
            checked={watchAccountStatus === UserAccountStatus.ACTIVE}
            onChange={(e) =>
              setValue(
                'accountStatus',
                e.target.checked
                  ? UserAccountStatus.ACTIVE
                  : UserAccountStatus.INACTIVE,
                { shouldDirty: true }
              )
            }
            style={{
              cursor: 'pointer',
              accentColor: 'var(--primary)',
              width: 16,
              height: 16
            }}
          />
        </label>
      </div>
    </FormDrawer>
  );
}
