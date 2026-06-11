import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { MapPin, ExternalLink } from 'lucide-react';
import { mockCustomers } from '../mock-data';
import { router } from '@shared/provider/RouterProvider';
import { Avatar, AvatarFallback } from '@shared/components/ui/avatar';

export function CustomerMapWidget() {
  const { t } = useTranslation();

  const customersWithMap = useMemo(
    () => mockCustomers.filter((c) => !!c.profile?.mapsUrl).slice(0, 100),
    []
  );

  return (
    <div
      className="glass-card overflow-hidden flex flex-col"
      style={{ minHeight: 380 }}
    >
      <div
        className="p-4 flex items-center gap-2.5"
        style={{ borderBottom: '1px solid var(--border)' }}
      >
        <div
          className="h-8 w-8 rounded-md inline-flex items-center justify-center"
          style={{
            background: 'var(--primary) / 0.15)',
            color: 'var(--primary)'
          }}
        >
          <MapPin className="h-4 w-4" />
        </div>
        <div>
          <h3 className="font-heading font-semibold text-[14px] text-(--foreground)">
            {t('dashboard.customerMap')}
          </h3>
          <p className="text-[11px] text-(--muted-foreground)">
            {customersWithMap.length} {t('dashboard.customersWithLocation')}
          </p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-2">
        {customersWithMap.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 gap-2 text-center">
            <MapPin
              className="h-10 w-10 text-muted-foreground"
              style={{ opacity: 0.3 }}
            />
            <p className="text-[12px] text-muted-foreground">
              {t('dashboard.noCustomerLocations')}
            </p>
          </div>
        ) : (
          customersWithMap.map((customer) => {
            const initials = (customer.username ?? '??')
              .slice(0, 2)
              .toUpperCase();
            return (
              <div
                key={customer.id}
                onClick={() => router.navigate({ to: `/customers/${customer.id}` })}
                className="flex items-center gap-3 p-2 rounded-md cursor-pointer transition-colors hover:bg-accent"
              >
                <Avatar className="h-8 w-8 shrink-0">
                  <AvatarFallback className="gradient-primary text-[10px] font-bold text-(--primary-foreground)">
                    {initials}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-semibold text-(--foreground) truncate">
                    @{customer.username}
                  </p>
                  <p className="text-[11px] text-(--muted-foreground) truncate">
                    {customer.profile?.city ?? ''}
                    {customer.profile?.address
                      ? ` · ${customer.profile.address}`
                      : ''}
                  </p>
                </div>
                <a
                  href={customer.profile!.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-semibold transition-colors text-(--muted-foreground) hover:text-(--primary)"
                  style={{
                    background: 'var(--muted)',
                    border: '1px solid var(--border)'
                  }}
                >
                  <ExternalLink className="h-3 w-3" /> Maps
                </a>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
