/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslation } from 'react-i18next';
import {
  ExternalLink,
  FileText,
  CreditCard,
  Clock,
  CheckCircle2,
  XCircle,
  MinusCircle,
  Lock
} from 'lucide-react';
import { Input } from '@shared/components/ui/input';
import { StatusBadge } from '@shared/components/ui/status-badge';
import { CellCustomerVerifiedBadge } from '@shared/components/ui/datatable/components/CellCustomerVerifiedBadge';
import {
  customerSchema,
  type CustomerFormValues
} from '@shared/schemas/customer-form.schema';
import { CustomerNode } from '../types';
import {
  UserAccountStatus,
  UserLegalVerificationStatus
} from '@shared/types/enum';
import { FormDrawer } from '@shared/components/ui/form-drawer';
import { Avatar, AvatarFallback } from '@shared/components/ui/avatar';
import { FormFieldWrapper } from '@shared/components/ui/form-field-wrapper';
import { useStore } from '@shared/store';
import { Button } from '@shared/components/ui';
import { DocumentCard } from '@shared/components/ui/legal-document-card';
import { CellLegalStatusBadge } from '@shared/components/ui/datatable/components/CellLegalStatus';
import { useUpdateCustomer } from '../api/update-customer';
import { showSuccessNotification } from '@shared/helpers/show-notification.helper';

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
        mapsUrl: '',
        legalVerificationStatus: UserLegalVerificationStatus.PENDING
      }
    }
  });

  const watchMapsUrl = watch('profile.mapsUrl');
  const watchIsVerified = watch('isVerified');
  const watchAccountStatus = watch('accountStatus');
  const watchLegalStatus = watch('profile.legalVerificationStatus');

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
          mapsUrl: customer.profile?.mapsUrl ?? '',
          legalVerificationStatus:
            customer.profile?.legalVerificationStatus ??
            UserLegalVerificationStatus.NOT_SUBMITTED
        }
      });
  }, [open, customer, reset]);

  const updateCustomer = useUpdateCustomer({
    mutationConfig: {
      onSuccess: () => {
        showSuccessNotification(i18n.t('forms.success.updated'));
        closeDrawer();
      }
    }
  });

  const onSubmit = async (data: CustomerFormValues) => {
    if (!customer) return;
    await updateCustomer.mutateAsync({
      params: { customerId: customer.id },
      body: {
        legalVerificationStatus: data.profile.legalVerificationStatus
      }
    });
  };
  /* *************************** RENDERING ******************************** */
  return (
    <FormDrawer
      open={open}
      onClose={closeDrawer}
      title={i18n.t('common.edit')}
      width="lg"
      isSubmitting={isSubmitting}
      isDirty={isDirty}
      onSubmit={handleSubmit(onSubmit)}
    >
      {customer && (
        <div className="flex items-center justify-between gap-3 mb-6 pb-4 border-b border-border">
          <div className="flex items-center gap-3">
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
          <div className="flex items-center gap-2">
            <CellCustomerVerifiedBadge isVerified={watchIsVerified} />
            <StatusBadge status={watchAccountStatus ?? UserAccountStatus.ACTIVE} />
          </div>
        </div>
      )}

      {/* ── COMPTE ── */}
      <p className="text-[10px] font-semibold uppercase tracking-[1px] text-(--muted-foreground) mb-3">
        {i18n.t('customers.account') ?? 'Compte'}
      </p>
      <div className="grid grid-cols-2 gap-4">
        <FormFieldWrapper
          label={i18n.t('customers.username')}
          required
          error={errors.username?.message}
        >
          <div className="relative">
            <Input
              {...register('username')}
              placeholder="ex: marie_d"
              readOnly
            />
            <Lock className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-(--muted-foreground)" />
          </div>
        </FormFieldWrapper>
        <FormFieldWrapper
          label={i18n.t('customers.phone')}
          required
          error={errors.phone?.message}
        >
          <div className="relative">
            <Input
              {...register('phone')}
              placeholder="+216 55 123 456"
              readOnly
            />
            <Lock className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-(--muted-foreground)" />
          </div>
        </FormFieldWrapper>
      </div>

      {/* ── BOUTIQUE ── */}
      <p className="text-[10px] font-semibold uppercase tracking-[1px] text-(--muted-foreground) mb-3 mt-6">
        {i18n.t('customers.shop') ?? 'Boutique'}
      </p>
      <div className="space-y-4">
        <FormFieldWrapper
          label={i18n.t('customers.shopName')}
          error={errors.profile?.shopName?.message}
          required
        >
          <div className="relative">
            <Input
              {...register('profile.shopName')}
              placeholder="Boutique Marie"
              readOnly
            />
            <Lock className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-(--muted-foreground)" />
          </div>
        </FormFieldWrapper>
        <FormFieldWrapper
          label={i18n.t('customers.address')}
          error={errors.profile?.address?.message}
          required
        >
          <div className="relative">
            <Input
              {...register('profile.address')}
              placeholder="12 Rue de la Paix"
              readOnly
            />
            <Lock className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-(--muted-foreground)" />
          </div>
        </FormFieldWrapper>
        <div className="grid grid-cols-2 gap-4">
          <FormFieldWrapper
            label={i18n.t('customers.city')}
            error={errors.profile?.city?.message}
            required
          >
            <div className="relative">
              <Input
                {...register('profile.city')}
                placeholder="Paris"
                readOnly
              />
              <Lock className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-(--muted-foreground)" />
            </div>
          </FormFieldWrapper>
          <FormFieldWrapper
            label={i18n.t('customers.postalCode')}
            error={errors.profile?.postalCode?.message}
            required
          >
            <div className="relative">
              <Input
                {...register('profile.postalCode')}
                placeholder="75002"
                readOnly
              />
              <Lock className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-(--muted-foreground)" />
            </div>
          </FormFieldWrapper>
        </div>
        <FormFieldWrapper
          label={i18n.t('customers.mapsUrl')}
          error={errors.profile?.mapsUrl?.message}
          required
        >
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Input
                {...register('profile.mapsUrl')}
                placeholder="https://maps.google.com/..."
                className="flex-1"
                readOnly
              />

              <Lock className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-(--muted-foreground)" />
            </div>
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

      {/* ── LEGAL DOCUMENTS ── */}
      <p className="text-[10px] font-semibold uppercase tracking-[1px] text-(--muted-foreground) mb-3 mt-6">
        {i18n.t('customers.legalDocuments')}
      </p>
      <div className="grid grid-cols-2 gap-4 mb-4 h-35">
        <DocumentCard
          label={i18n.t('customers.cinImage')}
          url={customer?.profile?.nationalIdImageUrl}
          icon={CreditCard}
        />
        <DocumentCard
          label={i18n.t('customers.legalDocument')}
          url={customer?.profile?.legalDocumentUrl}
          icon={FileText}
        />
      </div>

      {/* ── LEGAL STATUS ── */}
      <div className="flex items-center justify-between mb-2">
        <p className="text-[11px] font-medium text-(--muted-foreground)">
          {i18n.t('customers.legalStatus')}
        </p>
        {watchLegalStatus && <CellLegalStatusBadge status={watchLegalStatus} />}
      </div>
      <div className="grid grid-cols-4 gap-2">
        {([
          UserLegalVerificationStatus.NOT_SUBMITTED,
          UserLegalVerificationStatus.PENDING,
          UserLegalVerificationStatus.APPROVED,
          UserLegalVerificationStatus.REJECTED
        ] as const).map((status) => (
          <Button
            key={status}
            type="button"
            onClick={() =>
              setValue('profile.legalVerificationStatus', status, {
                shouldDirty: true
              })
            }
            className={`py-2 px-3 rounded-xl text-[11px] font-semibold border transition-all ${
              watchLegalStatus === status
                ? status === UserLegalVerificationStatus.APPROVED
                  ? 'bg-green-500/15 border-green-500 text-green-500'
                  : status === UserLegalVerificationStatus.REJECTED
                    ? 'bg-(--destructive)/15 border-(--destructive) text-(--destructive)'
                    : status === UserLegalVerificationStatus.PENDING
                      ? 'bg-(--warning)/15 border-(--warning) text-(--warning)'
                      : 'bg-(--muted)/50 border-(--foreground)/30 text-(--foreground)'
                : 'bg-(--muted) border-(--border) text-(--muted-foreground) hover:border-(--foreground)/30'
            }`}
          >
            {status === UserLegalVerificationStatus.NOT_SUBMITTED ? (
              <>
                <MinusCircle className="inline w-4 h-4 mr-1 text-(--muted-foreground)" />
                {i18n.t('customers.notSubmitted')}
              </>
            ) : status === UserLegalVerificationStatus.PENDING ? (
              <>
                <Clock className="inline w-4 h-4 mr-1 text-yellow-500" />
                {i18n.t('customers.pending')}
              </>
            ) : status === UserLegalVerificationStatus.APPROVED ? (
              <>
                <CheckCircle2 className="inline w-4 h-4 mr-1 text-green-500" />
                {i18n.t('customers.approved')}
              </>
            ) : (
              <>
                <XCircle className="inline w-4 h-4 mr-1 text-red-500" />
                {i18n.t('customers.rejected')}
              </>
            )}
          </Button>
        ))}
      </div>
    </FormDrawer>
  );
}
