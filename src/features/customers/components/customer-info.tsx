/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useTranslation } from 'react-i18next';
import { useParams } from '@tanstack/react-router';
import {
  Phone,
  MapPin,
  Pencil,
  ShieldOff,
  ShieldCheck as ShieldOn,
  ExternalLink,
  Store,
  Calendar,
  Clock
} from 'lucide-react';
import { Avatar, AvatarFallback } from '@shared/components/ui/avatar';
import { useGetCustomerById } from '../api/get-customer';
import { UserAccountStatus } from '@shared/types/enum';
import { Badge, Button, StatusBadge } from '@shared/components/ui';
import { toGoogleMapsEmbedUrl } from '@shared/helpers/transform-mapsUrl-embaded';
import { formatDate } from '@shared/helpers/format-date-helper';
import { CellCustomerVerifiedBadge } from '@shared/components/ui/datatable/components/CellCustomerVerifiedBadge';
import { useStore } from '@shared/store';
import { CustomerDrawer } from './customer-drawer';

/* -------------------------------------------------------------------------- */
/*                                Component                                   */
/* -------------------------------------------------------------------------- */
export default function CustomerInfo() {
  const { customerId } = useParams({
    from: '/_private/customers/$customerId/'
  });
  const { i18n } = useTranslation();
  const { data: customerdata } = useGetCustomerById({ customerId });
  const customer = customerdata?.data;
  const initials = (customer?.username ?? '??').slice(0, 2).toUpperCase();
  const isVerified = customer?.isVerified ?? false;
  const { openDrawer } = useStore();

  /* ******************************** RENDERING ******************************* */
  return (
    <>
      {/* LEFT */}
      <div className="glass-card overflow-y-auto h-full">
        <div
          style={{
            height: 4,
            background:
              'linear-gradient(90deg, var(--primary), var(--primary/ 0.5))'
          }}
        />
        <div className="p-5 flex flex-col items-center text-center gap-3.5">
          <Avatar className="h-18 w-18">
            <AvatarFallback className="gradient-primary text-xl font-bold --primary-foreground">
              {initials}
            </AvatarFallback>
          </Avatar>

          <div>
            <h2 className="font-heading font-bold text-lg text-(--foreground)">
              @{customer?.username}
            </h2>
            {customer?.profile?.shopName && (
              <p className="inline-flex items-center gap-1.5 mt-1 text-[12px] text-(--muted-foreground)">
                <Store className="h-3 w-3" /> {customer.profile.shopName}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-1.5">
            <Badge className="rounded-full text-[10px] font-bold px-2.5 bg-purple-100 text-purple-700 border-purple-500">
              {i18n.t('customers.customer')}
            </Badge>
            <CellCustomerVerifiedBadge isVerified={isVerified} />
            <StatusBadge
              status={customer?.accountStatus ?? UserAccountStatus.ACTIVE}
            />
          </div>

          <div
            style={{
              borderTop: '1px solid var(--border)',
              width: '100%',
              marginTop: 4
            }}
          />

          <div className="w-full text-left space-y-2.5 text-[13px]">
            {customer?.profile?.phoneNumber && (
              <div className="flex items-center gap-2.5 text-(--muted-foreground)">
                <Phone className="h-3.5 w-3.5 shrink-0" />
                <span className="text-(--foreground)">
                  {customer.profile.phoneNumber}
                </span>
              </div>
            )}
            {customer?.profile?.city && (
              <div className="flex items-center gap-2.5 text-(--muted-foreground)">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span className="text-(--foreground)">
                  {customer.profile.city}
                  {customer.profile.postalCode &&
                    ` ${customer.profile.postalCode}`}
                </span>
              </div>
            )}
            {customer?.profile?.address && (
              <div className="flex items-start gap-2.5 text-(--muted-foreground)">
                <MapPin className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                <span className="text-(--foreground)">
                  {customer?.profile?.address}
                </span>
              </div>
            )}
            {customer?.profile?.createdAt && (
              <div className="flex items-center gap-2.5 text-(--muted-foreground)">
                <Calendar className="h-3.5 w-3.5 shrink-0" />
                <span className="text-(--foreground)">
                  {i18n.t('customers.memberSince')}{' '}
                  {formatDate(
                    customer?.createdAt,
                    'dd MMM yyyy',
                    i18n.language
                  )}
                </span>
              </div>
            )}
            {customer?.updatedAt && (
              <div className="flex items-center gap-2.5 text-(--muted-foreground)">
                <Clock className="h-3.5 w-3.5 shrink-0" />
                <span className="text-(--foreground)">
                  {i18n.t('customers.updatedAt')}{' '}
                  {formatDate(
                    customer?.updatedAt,
                    'dd MMM yyyy',
                    i18n.language
                  )}
                </span>
              </div>
            )}
          </div>

          {/* MAP SECTION */}
          {(() => {
            const embedUrl = customer?.profile?.mapsUrl
              ? toGoogleMapsEmbedUrl(customer.profile.mapsUrl)
              : null;

            return (
              <>
                <div
                  style={{
                    borderTop: '1px solid var(--border)',
                    width: '100%'
                  }}
                />

                <div
                  className="w-full rounded-md overflow-hidden"
                  style={{ border: '1px solid var(--border)', height: 160 }}
                >
                  {embedUrl ? (
                    <iframe
                      src={embedUrl}
                      style={{ width: '100%', height: '100%', border: 0 }}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="map"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center gap-2 h-full text-center">
                      <MapPin
                        className="h-8 w-8"
                        style={{
                          color: 'var(--muted-foreground)',
                          opacity: 0.3
                        }}
                      />
                      <p
                        className="text-[12px]"
                        style={{ color: 'var(--muted-foreground)' }}
                      >
                        {i18n.t('customers.noMapUrl')}
                      </p>
                    </div>
                  )}
                </div>

                {customer?.profile?.mapsUrl ? (
                  <a
                    href={customer.profile.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-md text-[12px] font-semibold transition-colors text-(--foreground) hover:text-(--primary)"
                    style={{
                      background: 'var(--accent)',
                      border: '1px solid var(--border)'
                    }}
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    {i18n.t('customers.openInMaps')}
                  </a>
                ) : (
                  <Button
                    disabled
                    className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-md text-[12px] font-semibold cursor-not-allowed"
                    style={{
                      background: 'var(--accent)',
                      border: '1px solid var(--border)',
                      color: 'var(--muted-foreground)',
                      opacity: 0.5
                    }}
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    {i18n.t('customers.openInMaps')}
                  </Button>
                )}
              </>
            );
          })()}

          {/* BUTTONS */}
          <div
            style={{
              borderTop: '1px solid var(--border)',
              width: '100%'
            }}
          />

          <div className="w-full space-y-2">
            <Button
              className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-md text-[13px] font-semibold transition-colors text-(--foreground) hover:text-(--primary)"
              style={{
                background: 'var(--accent)',
                border: '1px solid var(--border)'
              }}
              onClick={() => openDrawer(`customerDrawer-${customer?.id}`)}
            >
              <Pencil className="h-3.5 w-3.5" /> {i18n.t('forms.edit')}
            </Button>
            <Button
              className="w-full inline-flex items-center justify-center gap-1.5 py-2 rounded-md text-[13px] font-semibold transition-colors"
              style={{
                background: 'transparent',
                border: `1px solid var(--${customer?.accountStatus === UserAccountStatus.ACTIVE ? 'destructive' : 'border'})`,
                color:
                  customer?.accountStatus === UserAccountStatus.ACTIVE
                    ? 'var(--destructive)'
                    : 'var(--foreground)'
              }}
            >
              {customer?.accountStatus === UserAccountStatus.ACTIVE ? (
                <>
                  <ShieldOff className="h-3.5 w-3.5" />{' '}
                  {i18n.t('customers.block')}
                </>
              ) : (
                <>
                  <ShieldOn className="h-3.5 w-3.5" />{' '}
                  {i18n.t('customers.unblock')}
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
      <CustomerDrawer customer={customer ?? null} />
    </>
  );
}
