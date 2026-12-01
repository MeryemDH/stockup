/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams } from '@tanstack/react-router';
import {
  Phone,
  MapPin,
  ExternalLink,
  Store,
  Calendar,
  Clock,
  CreditCard,
  FileText,
  LocateFixed
} from 'lucide-react';
import { Avatar, AvatarFallback } from '@shared/components/ui/avatar';
import { useGetCustomerById } from '../api/get-customer';
import { UserAccountStatus } from '@shared/types/enum';
import { Badge, StatusBadge } from '@shared/components/ui';
import { toGoogleMapsEmbedUrl } from '@shared/helpers/transform-mapsUrl-embaded';
import { formatDate } from '@shared/helpers/format-date-helper';
import { CellCustomerVerifiedBadge } from '@shared/components/ui/datatable/components/CellCustomerVerifiedBadge';
import { DocumentCard } from '@shared/components/ui/legal-document-card';
import { CellLegalStatusBadge } from '@shared/components/ui/datatable/components/CellLegalStatus';

/* -------------------------------------------------------------------------- */
/*                                Component                                   */
/* -------------------------------------------------------------------------- */

type Tab = 'infos' | 'docs';

export default function CustomerInfo() {
  const { customerId } = useParams({
    from: '/_private/customers/$customerId/'
  });
  const { i18n } = useTranslation();
  const { data: customerdata } = useGetCustomerById({ customerId });
  const customer = customerdata?.data;
  const initials = (customer?.username ?? '??').slice(0, 2).toUpperCase();
  const isVerified = customer?.isVerified ?? false;

  const [activeTab, setActiveTab] = useState<Tab>('infos');

  /* ******************************** RENDERING ******************************* */
  return (
    <>
      <div className="glass-card h-full max-lg:h-auto flex flex-col overflow-hidden">
        {/* ── Partie scrollable fixe (avatar, badges, tabs, infos) ── */}
        <div className="p-5 flex flex-col items-center text-center gap-3.5">
          {/* AVATAR */}
          <div className="relative w-full flex justify-center">
            <Avatar className="h-16 w-16">
              <AvatarFallback className="gradient-primary text-xl font-bold">
                {initials}
              </AvatarFallback>
            </Avatar>
          </div>

          {/* NAME + SHOP */}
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

          {/* STATUS BADGES */}
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            <Badge className="rounded-full text-[10px] font-bold px-2.5 bg-purple-500/10 text-purple-700 border-purple-500">
              {i18n.t('customers.customer')}
            </Badge>
            <CellCustomerVerifiedBadge isVerified={isVerified} />
            <StatusBadge
              status={customer?.accountStatus ?? UserAccountStatus.ACTIVE}
            />
          </div>

          {/* TABS */}
          <div className="flex w-full border-b border-(--border)">
            {(['infos', 'docs'] as Tab[]).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className="flex-1 py-1.5 text-[11px] transition-colors bg-transparent border-0 cursor-pointer"
                style={{
                  color:
                    activeTab === tab
                      ? 'var(--primary)'
                      : 'var(--muted-foreground)',
                  fontWeight: activeTab === tab ? 500 : 400,
                  borderBottom:
                    activeTab === tab
                      ? '2px solid var(--primary)'
                      : '2px solid transparent',
                  marginBottom: -1
                }}
              >
                {tab === 'infos'
                  ? i18n.t('customers.tabInfos')
                  : i18n.t('customers.tabDocs')}
              </button>
            ))}
          </div>
        </div>

        {/* ══════════════════════════════════════════
          TAB 1 — INFOS & MAP  (flex-1 = prend tout l'espace restant)
      ══════════════════════════════════════════ */}
        {activeTab === 'infos' && (
          <div className="flex flex-col flex-1 min-h-0 px-5 pb-5 gap-2.5">
            {/* INFOS */}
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
                  <LocateFixed className="h-3.5 w-3.5 shrink-0" />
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

            {/* DIVIDER */}
            <div
              style={{ borderTop: '1px solid var(--border)', width: '100%' }}
            />

            {/* MAP — flex-1 : prend tout l'espace vertical restant */}
            {(() => {
              const embedUrl = customer?.profile?.mapsUrl
                ? toGoogleMapsEmbedUrl(customer.profile.mapsUrl)
                : null;

              return (
                <div
                  className="w-full rounded-md overflow-hidden relative flex-1"
                  style={{ border: '1px solid var(--border)', minHeight: 120 }}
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

                  {customer?.profile?.mapsUrl ? (
                    <a
                      href={customer.profile.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="absolute top-2 right-2 flex items-center justify-center rounded-md transition-opacity opacity-80 hover:opacity-100"
                      style={{
                        width: 26,
                        height: 26,
                        background: 'rgba(255,255,255,0.95)',
                        border: '1px solid rgba(0,0,0,0.1)',
                        color: 'var(--foreground)',
                        backdropFilter: 'blur(4px)',
                        textDecoration: 'none'
                      }}
                      title={i18n.t('customers.openInMaps')}
                    >
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ) : (
                    <div
                      className="absolute top-2 right-2 flex items-center justify-center rounded-md cursor-not-allowed"
                      style={{
                        width: 26,
                        height: 26,
                        background: 'rgba(255,255,255,0.95)',
                        border: '1px solid rgba(0,0,0,0.1)',
                        color: 'var(--muted-foreground)',
                        opacity: 0.35
                      }}
                    >
                      <ExternalLink className="h-3 w-3" />
                    </div>
                  )}
                </div>
              );
            })()}
          </div>
        )}

        {/* ══════════════════════════════════════════
          TAB 2 — LEGAL DOCS
      ══════════════════════════════════════════ */}
        {activeTab === 'docs' && (
          <div className="flex flex-col flex-1 min-h-0 px-5 pb-5 gap-2.5">
            <div className="flex items-center justify-between mb-2.5">
              <p className="text-[10px] font-semibold uppercase tracking-[1px] text-(--muted-foreground)">
                {i18n.t('common.legalStatus')}
              </p>
              {customer?.profile?.legalVerificationStatus && (
                <CellLegalStatusBadge
                  status={customer.profile.legalVerificationStatus}
                />
              )}
            </div>
            <div className="grid grid-cols-1 gap-2 flex-1 min-h-0 max-lg:*:h-35">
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
          </div>
        )}
      </div>
    </>
  );
}
